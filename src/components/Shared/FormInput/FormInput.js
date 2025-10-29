import React, {
  useEffect,
  useState,
  useRef,
  useImperativeHandle,
  forwardRef,
} from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, Image, Pressable, TextInput} from 'react-native';

import {formatNumber} from 'libphonenumber-js';

import Eye from 'assets/images/eye.webp';
import EyeSlash from 'assets/images/eye-slash.webp';

import {getRutFormat} from 'utils/utils/getRutFormat';
import {currencyFormat} from 'utils/utils/currencyFormat';
import {removeCurrencyFormat} from 'utils/utils/removeCurrencyFormat';

import {BLACK, GRAY} from 'utils/colors';

const FormInput = forwardRef(
  (
    {
      mode,
      visiblePassword,
      changeVisibility,
      name,
      placeholder,
      keyboardType,
      value,
      maxLength,
      maxDigits,
      type,
      variant,
      holderMode,
      onChange,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef();
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
      if (value != null) {
        setInputValue(value);
      }
    }, [value]);

    useImperativeHandle(ref, () => ({
      clearInput() {
        clearInput();
      },
      focus() {
        focus();
      },
    }));

    const clearInput = () => {
      if (inputRef && inputRef.current) {
        inputRef.current.clear();
      }
    };

    const focus = () => {
      if (inputRef && inputRef.current) {
        inputRef.current.focus();
      }
    };

    const onEndEditing = () => {
      if (type === 'rut') {
        if (inputValue !== null && inputValue !== '' && inputValue.length > 1) {
          setInputValue(getRutFormat(inputValue));
        }
      } else if (type === 'currency') {
        if (inputValue !== null && inputValue !== undefined && inputValue > 0) {
          let numberValue = inputValue.replace(/[^0-9\.-]+/g, '');
          if (numberValue.includes('.')) {
            numberValue = numberValue.replace(/\./g, '');
          }
          const numberInput = Number(numberValue.substring(0, 7));
          if (numberInput > 0) {
            setInputValue(currencyFormat(numberInput));
          } else {
            setInputValue(0);
          }
        }
      }
    };

    const handleChange = event => {
      const eventValue = event.nativeEvent.text;
      let val;
      if (type === 'currency') {
        val = removeCurrencyFormat(eventValue).substring(0, maxDigits);
        val = isNaN(val) ? 0 : val;
        setInputValue(val);
      } else if (type === 'rut') {
        val = eventValue.replace(/[^0-9\kK-]+/g, '');
        setInputValue(val);
      } else if (type === 'phone') {
        const regex = /^\+56/;
        const numCountry = 56;
        if (eventValue.length > 1) {
          val = formatNumber(
            `+${numCountry}${eventValue.replace(regex, '')}`,
            'International',
          );
        } else {
          val = formatNumber(`+${numCountry}${eventValue}`, 'International');
        }
        setInputValue(val);
      } else if (type === 'account') {
        val = eventValue.replace(/[^0-9]+/g, '');
        setInputValue(val);
      } else {
        val = eventValue;
        setInputValue(eventValue);
      }
      onChange(val);
    };

    return (
      <View
        style={[
          styles.input,
          variant != null ? styles.secondary : styles.primary,
        ]}>
        <TextInput
          ref={inputRef}
          {...rest}
          name={name}
          secureTextEntry={mode === 'password' && !visiblePassword}
          placeholder={placeholder}
          autoCapitalize="none"
          maxLength={maxLength}
          autoCorrect={false}
          value={inputValue}
          placeholderTextColor={holderMode ? BLACK : GRAY}
          style={styles.textInput}
          keyboardType={keyboardType}
          onChange={handleChange}
          onEndEditing={onEndEditing}
        />
        {mode === 'password' && (
          <Pressable
            onPress={() => changeVisibility()}
            style={styles.iconPassword}>
            {visiblePassword ? (
              <Image source={EyeSlash} style={styles.iconEye} />
            ) : (
              <Image source={Eye} style={styles.iconEye} />
            )}
          </Pressable>
        )}
      </View>
    );
  },
);

FormInput.propTypes = {
  mode: PropTypes.string,
  visiblePassword: PropTypes.bool,
  changeVisibility: PropTypes.func,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  keyboardType: PropTypes.string,
  value: PropTypes.any,
  maxLength: PropTypes.number,
  maxDigits: PropTypes.number,
  onChange: PropTypes.func,
  type: PropTypes.string,
  variant: PropTypes.string,
};

export default FormInput;
