import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing } from '../theme';

/**
 * Reusable labelled text input.
 *
 * Every difference between one field and the next is passed in as a prop:
 * the label, the placeholder, whether the text is hidden, the keyboard type,
 * and anything shown to the left or right inside the box.
 */
export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  leftText,
  rightText,
  onPressRight,
}) {
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={styles.box}>
        {leftText ? <Text style={styles.leftText}>{leftText}</Text> : null}

        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
        />

        {rightText ? (
          <TouchableOpacity onPress={onPressRight} disabled={!onPressRight}>
            <Text style={styles.rightText}>{rightText}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: spacing.field,
  },
  label: {
    fontSize: 12,
    color: colors.label,
    marginBottom: 6,
  },
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.input,
    paddingHorizontal: 12,
    height: 48,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: colors.inputText,
    padding: 0,
  },
  leftText: {
    fontSize: 15,
    marginRight: 8,
    color: colors.inputText,
  },
  rightText: {
    fontSize: 16,
    marginLeft: 8,
    color: colors.placeholder,
  },
});
