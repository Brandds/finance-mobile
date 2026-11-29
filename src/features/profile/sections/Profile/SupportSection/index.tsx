import { Linking } from "react-native";
import { Icon } from "@/components";
import SettingsItem from "@/components/Settings/SettingsItem";
import SettingsSection from "@/components/Settings/SettingsSection";
import Typography from "@/components/Typography/Typography";
import { useToast } from "@/hooks/useToasts";
import { useTheme } from "@/theme/ThemeProvider";
import { legalDocuments } from "./legalDocuments";
import { SupportSectionProps } from "./types";

export default function SupportSection({ onHelpPress }: SupportSectionProps) {
  const { showToast } = useToast();
  const theme = useTheme();

  async function openLegalDocument(title: string, url: string) {
    try {
      await Linking.openURL(url);
    } catch {
      showToast({
        title,
        message: "Não foi possível abrir o documento. Tente novamente.",
        type: "error",
      });
    }
  }

  return (
    <SettingsSection title="Suporte">
      <SettingsItem
        icon={<Icon name="help-outline" size={20} />}
        title="Central de Ajuda"
        onPress={onHelpPress}
      />

      {legalDocuments.map(({ title, url }, index) => (
        <SettingsItem
          key={title}
          icon={<Icon name="description" size={20} />}
          title={title}
          onPress={() => void openLegalDocument(title, url)}
          accessibilityRole="link"
          divider={index < legalDocuments.length - 1}
        />
      ))}

      {legalDocuments.length === 0 && (
        <Typography
          variant="body2"
          color={theme.colors.textSecondary}
          style={{ padding: theme.spacing.md }}
        >
          Os documentos legais estão indisponíveis no momento.
        </Typography>
      )}
    </SettingsSection>
  );
}
