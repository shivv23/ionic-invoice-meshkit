import React, { useState } from "react";
import * as AppGeneral from "../socialcalc/index.js";
import { File } from "../Storage/LocalStorage";
import { DATA } from "../../app-data.js";
import { IonAlert, IonIcon } from "@ionic/react";
import { add } from "ionicons/icons";
import { useStore } from "../../contexts/StoreContext";
import { useInvoice } from "../../contexts/InvoiceContext";

const NewFile: React.FC = () => {
  const store = useStore();
  const { selectedFile, setSelectedFile, billType } = useInvoice();
  const [showAlertNewFileCreated, setShowAlertNewFileCreated] = useState(false);

  const newFile = () => {
    if (selectedFile !== "default") {
      const content = encodeURIComponent(AppGeneral.getSpreadsheetContent());
      const data = store._getFile(selectedFile);
      const file = new File(
        (data as any).created,
        new Date().toString(),
        content,
        selectedFile,
        billType
      );
      store._saveFile(file);
      setSelectedFile(selectedFile);
    }
    const msc = DATA["home"][AppGeneral.getDeviceType()]["msc"];
    AppGeneral.viewFile("default", JSON.stringify(msc));
    setSelectedFile("default");
    setShowAlertNewFileCreated(true);
  };

  return (
    <React.Fragment>
      <IonIcon
        icon={add}
        slot="end"
        className="ion-padding-end"
        size="large"
        onClick={() => {
          newFile();
        }}
      />
      <IonAlert
        animated
        isOpen={showAlertNewFileCreated}
        onDidDismiss={() => setShowAlertNewFileCreated(false)}
        header="Alert Message"
        message={"New file created!"}
        buttons={["Ok"]}
      />
    </React.Fragment>
  );
};

export default NewFile;
