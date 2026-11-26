import { toastMessages, toastTitles } from "@/constants/toast.constants";
import { useToast } from "@/hooks/useToasts";
import { useAuthStore } from "@/store/auth/auth.store";
import { Linking } from "react-native";

export function useProfile() {

  const signOut =
    useAuthStore(
      state => state.signOut
    );
  const { showToast } = useToast();

  async function handleHelp() {
    const url = process.env.EXPO_PUBLIC_HELP_CENTER_URL?.trim();
    const title = "Central de Ajuda";
    if (!url || !/^https:\/\/(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:[/?#][^\s\\]*)?$/i.test(url)) {
      showToast({
        title,
        message: "A Central de Ajuda está indisponível no momento.",
        type: "error",
      });
      return;
    }

    try {
      await Linking.openURL(url);
    } catch {
      showToast({
        title,
        message: "Não foi possível abrir a Central de Ajuda. Tente novamente.",
        type: "error",
      });
    }
  }

  async function handleLogout() {
    try {
      await signOut();
      showToast({
        title: toastTitles.SUCESSO,
        message: toastMessages.LOGOUT_REALIZADO,
        type: "success",
      });
    } catch {
      showToast({
        title: toastTitles.ERRO,
        message: toastMessages.ERRO_LOGOUT,
        type: "error",
      });
    }
  }

  return {
    handleHelp,
    handleLogout,
  };
}
