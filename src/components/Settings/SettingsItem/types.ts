import React from "react";
import type { AccessibilityRole } from "react-native";

export type SettingsItemProps = {
  icon: React.ReactNode;
  title: string;

  value?: string;

  rightContent?: React.ReactNode;

  onPress?: () => void;
  accessibilityRole?: AccessibilityRole;

  divider?: boolean;

  showChevron?: boolean;
};
