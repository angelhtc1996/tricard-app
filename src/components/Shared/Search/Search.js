import React, {
  useEffect,
  useState,
  useImperativeHandle,
  forwardRef,
} from 'react';
import PropTypes from 'prop-types';

import styles from './styles';

import {View, TextInput, Image} from 'react-native';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import {validateArray} from 'utils/utils/validateArray';
import {movementDateForm} from 'utils/utils/movementDateForm';
import {dateFormat} from 'utils/utils/dateFormat';
import {currencyFormat} from 'utils/utils/currencyFormat';

import {GRAY_3} from 'utils/colors';

import SearchIcon from 'assets/images/search0.webp';

const Search = forwardRef((props, ref) => {
  const {t} = useTranslation();

  const [searchText, setSearchText] = useState('');

  useImperativeHandle(ref, () => ({
    clearValue() {
      clearValue();
    },
  }));

  useEffect(() => {
    if (props.items && searchText) {
      if (searchText !== '' && searchText.length > 1) {
        searchItem(searchText);
      } else {
        props.onResult(props.items, false);
      }
    }
  }, [searchText]);

  const clearValue = () => {
    setSearchText('');
  };

  const searchItem = query => {
    if (query && props.items && props.searchParams) {
      const items = props.items;
      if (validateArray(items)) {
        const formattedQuery = query.toLowerCase();
        const filteredData = items
          .map(item => {
            if (validateArray(contains(item, formattedQuery))) {
              return item;
            }
          })
          .filter(x => x);
        props.onResult(filteredData, true);
      }
    }
  };

  const contains = (item, query) => {
    let queryItems = [];
    const params = props.searchParams;
    Object.keys(item).forEach(key => {
      if (item && item[key] && query && params && params.includes(key)) {
        let formattedItem = item[key].toString().toLowerCase();
        if (formattedItem) {
          if (
            key === 'date' ||
            key === 'processDate' ||
            key === 'billingDate'
          ) {
            if (
              movementDateForm(formattedItem).includes(query) ||
              dateFormat(formattedItem).includes(query)
            ) {
              queryItems.push(item);
            }
          } else if (key === 'amount' || key === 'totalAmount') {
            if (
              currencyFormat(formattedItem).includes(query) ||
              formattedItem.includes(query)
            ) {
              queryItems.push(item);
            }
          } else if (formattedItem.includes(query)) {
            queryItems.push(item);
          }
        }
      }
    });
    return queryItems;
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={[
          styles.input,
          props.size && props.size === 'sm' ? styles.inputSM : styles.inputMD,
        ]}
        onChangeText={text => {
          setSearchText(text);
          if (props.onChangeText) {
            props.onChangeText(text);
          }
        }}
        placeholder={props.placeholder ? props.placeholder : t('search')}
        placeholderTextColor={GRAY_3}
        value={searchText}
        maxLength={40}
      />
      <View style={styles.iconContainer}>
        <Image source={SearchIcon} style={styles.icon} />
      </View>
    </View>
  );
});

Search.propTypes = {
  items: PropTypes.array,
  searchParams: PropTypes.array.isRequired,
  placeholder: PropTypes.string,
  defaultSearch: PropTypes.string,
  size: PropTypes.string,
  onResult: PropTypes.func.isRequired,
  onChangeText: PropTypes.func,
};

export default Search;
