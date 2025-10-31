import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TextInputProps,
  TouchableOpacity,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import Colors from '@/constants/Colors';
import Layout from '@/constants/Layout';
import { Text } from './Text';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string | null;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isFullWidth?: boolean;
  isPassword?: boolean;
  helperText?: string;
}

export function Input({
  label,
  error,
  leftIcon,
  rightIcon,
  isFullWidth = false,
  isPassword = false,
  helperText,
  style,
  ...props
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(!isPassword);

  const inputContainerStyles = [
    styles.inputContainer,
    isFocused && styles.inputContainerFocused,
    error && styles.inputContainerError,
    isFullWidth && styles.fullWidth,
  ];

  const inputStyles = [
    styles.input,
    leftIcon && styles.inputWithLeftIcon,
    (rightIcon || isPassword) && styles.inputWithRightIcon,
  ];

  return (
    <View style={[styles.container, isFullWidth && styles.fullWidth, style]}>
      {label && (
        <Text variant="bodySmall" style={styles.label} weight="medium">
          {label}
        </Text>
      )}
      
      <View style={inputContainerStyles}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        
        <TextInput
          style={inputStyles}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholderTextColor={Colors.gray[400]}
          secureTextEntry={isPassword && !showPassword}
          {...props}
        />
        
        {isPassword ? (
          <TouchableOpacity
            style={styles.rightIcon}
            onPress={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <Eye size={20} color={Colors.gray[500]} />
            ) : (
              <EyeOff size={20} color={Colors.gray[500]} />
            )}
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={styles.rightIcon}>{rightIcon}</View>
        ) : null}
      </View>
      
      {error ? (
        <Text variant="caption" color={Colors.error[500]} style={styles.errorText}>
          {error}
        </Text>
      ) : helperText ? (
        <Text variant="caption" color={Colors.gray[500]} style={styles.helperText}>
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Layout.spacing.md,
  },
  label: {
    marginBottom: Layout.spacing.xs,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.gray[300],
    borderRadius: Layout.borderRadius.md,
    backgroundColor: Colors.white,
  },
  inputContainerFocused: {
    borderColor: Colors.primary[500],
  },
  inputContainerError: {
    borderColor: Colors.error[500],
  },
  input: {
    flex: 1,
    height: 48,
    paddingHorizontal: Layout.spacing.md,
    fontSize: 16,
    color: Colors.text.primary,
    fontFamily: 'Inter-Regular',
  },
  inputWithLeftIcon: {
    paddingLeft: Layout.spacing.xs,
  },
  inputWithRightIcon: {
    paddingRight: Layout.spacing.xs,
  },
  leftIcon: {
    marginLeft: Layout.spacing.md,
  },
  rightIcon: {
    marginRight: Layout.spacing.md,
  },
  fullWidth: {
    width: '100%',
  },
  errorText: {
    marginTop: Layout.spacing.xs,
  },
  helperText: {
    marginTop: Layout.spacing.xs,
  },
});