import {
  IonButton,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonPage,
  IonPopover,
  IonTitle,
  IonToolbar,
  IonButtons,
} from "@ionic/react";
import { APP_NAME, DATA } from "../app-data";
import * as AppGeneral from "../components/socialcalc/index.js";
import { useEffect, useState, useCallback, useMemo } from "react";
import { menu, settings, arrowBack } from "ionicons/icons";
import "./Home.css";
import Menu from "../components/Menu/Menu";
import NewFile from "../components/NewFile/NewFile";
import Dashboard from "../components/Dashboard/Dashboard";
import { InvoiceContext, InvoiceContextValue } from "../contexts/InvoiceContext";

const Home: React.FC = () => {
  const [view, setView] = useState<"dashboard" | "editor">("dashboard");
  const [showMenu, setShowMenu] = useState(false);
  const [showPopover, setShowPopover] = useState<{
    open: boolean;
    event: Event | undefined;
  }>({ open: false, event: undefined });
  const [selectedFile, setSelectedFile] = useState("default");
  const [billType, setBillType] = useState(1);
  const [device] = useState<"default">("default");

  const activateFooter = useCallback((footer: number) => {
    AppGeneral.activateFooterButton(footer);
  }, []);

  useEffect(() => {
    const data = DATA["home"][device]["msc"];
    AppGeneral.initializeApp(JSON.stringify(data));
  }, []);

  useEffect(() => {
    activateFooter(billType);
  }, [billType, activateFooter]);

  const footers = DATA["home"][device]["footers"];
  const footersList = footers.map((footerArray) => {
    return (
      <IonButton
        key={footerArray.index}
        expand="full"
        color="light"
        className="ion-no-margin"
        onClick={() => {
          setBillType(footerArray.index);
          activateFooter(footerArray.index);
          setShowPopover({ open: false, event: undefined });
        }}
      >
        {footerArray.name}
      </IonButton>
    );
  });

  const invoiceCtx = useMemo<InvoiceContextValue>(
    () => ({
      selectedFile,
      setSelectedFile,
      billType,
      setBillType,
      showMenu,
      setShowMenu,
    }),
    [selectedFile, billType, showMenu]
  );

  return (
    <InvoiceContext.Provider value={invoiceCtx}>
      <IonPage>
        <IonHeader>
          <IonToolbar color="primary">
            <IonButtons slot="start">
              {view === "editor" && (
                <IonButton onClick={() => setView("dashboard")}>
                  <IonIcon icon={arrowBack} />
                </IonButton>
              )}
            </IonButtons>
            <IonTitle>{APP_NAME}</IonTitle>
            <IonButtons slot="end">
              {view === "editor" && (
                <>
                  <IonIcon
                    icon={settings}
                    className="ion-padding-end"
                    size="large"
                    onClick={(e) => {
                      setShowPopover({ open: true, event: e.nativeEvent });
                    }}
                  />
                  <NewFile />
                </>
              )}
              <IonPopover
                animated
                keyboardClose
                backdropDismiss
                event={showPopover.event}
                isOpen={showPopover.open}
                onDidDismiss={() =>
                  setShowPopover({ open: false, event: undefined })
                }
              >
                {footersList}
              </IonPopover>
            </IonButtons>
          </IonToolbar>
        </IonHeader>
        <IonContent fullscreen>
          {view === "dashboard" ? (
            <Dashboard
              onOpenFile={(key, bT) => {
                setSelectedFile(key);
                setBillType(bT);
                setView("editor");
              }}
            />
          ) : null}

          <div
            style={{
              display: view === "editor" ? "flex" : "none",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <IonToolbar color="secondary">
              <IonTitle className="ion-text-center">
                Editing : {selectedFile}
              </IonTitle>
            </IonToolbar>

            <div id="container" style={{ flex: 1 }}>
              <div id="workbookControl"></div>
              <div id="tableeditor"></div>
              <div id="msg"></div>
            </div>
          </div>

          {view === "editor" && (
            <IonFab vertical="bottom" horizontal="end" slot="fixed">
              <IonFabButton
                type="button"
                onClick={() => setShowMenu(true)}
              >
                <IonIcon icon={menu} />
              </IonFabButton>
            </IonFab>
          )}

          <Menu />
        </IonContent>
      </IonPage>
    </InvoiceContext.Provider>
  );
};

export default Home;
