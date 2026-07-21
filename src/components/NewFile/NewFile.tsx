import React, { useState } from "react";
import * as AppGeneral from "../socialcalc/index.js";
import { File, Local, FileData } from "../Storage/LocalStorage";
import { DATA } from "../../app-data.js";
import { IonAlert, IonIcon } from "@ionic/react";
import { add } from "ionicons/icons";

interface NewFileProps {
  file: string;
  updateSelectedFile: (file: string) => void;
  store: Local;
  billType: number;
}

const NewFile: React.FC<NewFileProps> = (props) => {
  const [showAlertNewFileCreated, setShowAlertNewFileCreated] = useState(false);
  const newFile = async () => {
    if (props.file !== "default") {
      const content = encodeURIComponent(AppGeneral.getSpreadsheetContent());
      const data: FileData = await props.store._getFile(props.file);
      const file = new File(
        data.created,
        new Date().toString(),
        content,
        props.file,
        props.billType
      );
      await props.store._saveFile(file);
      props.updateSelectedFile(props.file);
    }
    const msc = DATA["home"][AppGeneral.getDeviceType() as keyof typeof DATA["home"]]["msc"];
    AppGeneral.viewFile("default", JSON.stringify(msc));
    props.updateSelectedFile("default");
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
          // console.log("New file clicked");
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
