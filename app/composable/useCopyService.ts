import { useMessage } from "naive-ui";

export const useCopyService = () => {
  const message = useMessage();

  const copyService = (val: any, msg: string) => {
    navigator.clipboard
      .writeText(val)
      .then(() => {
        message.success(msg);
        console.log("Copied:", val);
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });
  };

  return { copyService };
};
