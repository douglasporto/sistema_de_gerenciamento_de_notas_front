import { useAlert } from "../hooks/ProviderAlert";

export const ContainerAlert = () => {
  const { alert, success } = useAlert();

  return (
    <>
      {alert && <div className="alerta">{alert}</div>}
      {success && <div className="sucesso">{success}</div>}
    </>
  );
};
