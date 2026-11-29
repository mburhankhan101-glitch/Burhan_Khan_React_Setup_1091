import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius } from '../theme';

/**
 * Reusable button.
 *
 * `variant` picks the look: "primary" is the solid blue button, "social" is the
 * white button with a border used for Google and Facebook. The icon and its
 * colour are props, so the same component covers every button in the app.
 */
export default function AppButton({
  title,
  onPress,
  variant = 'primary',
  icon,
  iconColor,
  iconBackground,
}) {
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[styles.button, isPrimary ? styles.primary : styles.social]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {icon ? (
        <View style={[styles.icon, iconBackground ? { backgroundColor: iconBackground } : null]}>
          <Text style={[styles.iconText, iconColor ? { color: iconColor } : null]}>{icon}</Text>
        </View>
      ) : null}

      <Text style={[styles.title, isPrimary ? styles.primaryTitle : styles.socialTitle]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: radius.button,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  social: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
  },
  primaryTitle: {
    color: colors.primaryText,
  },
  socialTitle: {
    color: colors.heading,
  },
  icon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  iconText: {
    fontSize: 14,
    fontWeight: '700',
  },
});
