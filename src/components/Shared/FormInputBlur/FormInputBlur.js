import React, {useState, useRef, useImperativeHandle, forwardRef} from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {
  View,
  Image,
  Pressable,
  TextInput,
  ImageBackground,
  Platform,
} from 'react-native';
import {VibrancyView} from '@react-native-community/blur';

import Eye from 'assets/images/eye.webp';
import EyeSlash from 'assets/images/eye-slash.webp';

import AlphaImage0 from 'assets/images/transparenciaBlur.png';

import {getRutFormat} from 'utils/utils/getRutFormat';

import {GRAY} from 'utils/colors';

const FormInputBlur = forwardRef(
  (
    {
      mode,
      visiblePassword,
      changeVisibility,
      name,
      placeholder,
      keyboardType,
      _value,
      maxLength,
      type,
      _variant,
      onChange,
      ...rest
    },
    ref,
  ) => {
    const inputRef = useRef(null);

    const [inputValue, setInputValue] = useState('');

    useImperativeHandle(ref, () => ({
      clearInput() {
        clearInput();
      },
    }));

    const clearInput = () => {
      if (inputRef && inputRef.current) {
        inputRef.current.clear();
      }
    };

    const onEndEditing = () => {
      if (type === 'rut') {
        if (inputValue !== null && inputValue !== '' && inputValue.length > 1) {
          setInputValue(getRutFormat(inputValue));
        }
      }
    };

    const handleChange = event => {
      let eventValue = event.nativeEvent.text;
      let val = eventValue.replace(/[^0-9\kK-]+/g, '');
      setInputValue(val);
      onChange(val);
    };

    const FormTextInput = () => (
      <View style={styles.flex}>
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
          placeholderTextColor={GRAY}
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

    if (Platform.OS === 'ios') {
      return (
        <VibrancyView
          style={styles.inputIos}
          blurType={'light'}
          blurAmount={10}>
          {FormTextInput()}
        </VibrancyView>
      );
    } else {
      return (
        <View>
          <ImageBackground
            source={AlphaImage0}
            style={styles.imageInput}
            blurRadius={100}
            downsampleFactor={5}
            overlayColor={'rgba(255, 255, 255, .3)'}>
            {FormTextInput()}
          </ImageBackground>
        </View>
      );
    }
  },
);

FormInputBlur.propTypes = {
  mode: PropTypes.string,
  visiblePassword: PropTypes.bool,
  changeVisibility: PropTypes.func,
  name: PropTypes.string,
  placeholder: PropTypes.string,
  keyboardType: PropTypes.string,
  value: PropTypes.string,
  maxLength: PropTypes.number,
  type: PropTypes.string,
  variant: PropTypes.string,
  onChange: PropTypes.func,
};

export default FormInputBlur;
