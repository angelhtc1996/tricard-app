import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import {View, Text, Pressable, Image, Modal} from 'react-native';
import styles from './styles';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Share from 'react-native-share';
import PDFView from 'react-native-view-pdf';

import CloseIcon from 'assets/images/document_close.webp';
import FooterShare from 'components/Shared/FooterShare/FooterShare';

import {downloadFileAsBlob} from 'utils/utils/downloadFileAsBlob';
import {isURL} from 'utils/utils/validateUrl';
import {isBase64} from 'utils/utils/validateBase64';

const PdfTextAction = props => (
  <Text style={styles.textAction}>{props.text}</Text>
);

const PdfViewer = props => {
  const {t} = useTranslation();

  const [resourceType, setResourceType] = useState('base64');
  const [onLoad, setOnLoad] = useState(true);
  const [onLoadError, setOnLoadError] = useState(false);

  useEffect(() => {
    getResourceType();
  }, [props]);

  const getResourceType = () => {
    if (isURL(props.data)) {
      setResourceType('url');
    } else if (isBase64(props.data)) {
      setResourceType('base64');
    }
  };

  const sharePdf = async save => {
    let url = null;

    if (isURL(props.data)) {
      try {
        const blob = await downloadFileAsBlob(props.data);
        url = `data:application/pdf;base64,${blob}`;
      } catch (e) {
        console.error('error to get a blob document ' + e);
      }
    } else if (isBase64(props.data)) {
      url = `data:application/pdf;base64,${props.data}`;
    }

    let shareOptions = {
      title: 'Compartir documento',
      failOnCancel: false,
      url,
    };

    if (save) {
      shareOptions.saveToFiles = true;
    }

    try {
      await Share.open(shareOptions);
    } catch (e) {
      console.log('SharePdfBase64 Error ', e);
    }
  };

  return (
    <Modal
      animationType="none"
      transparent={false}
      visible={props.data ? true : false}
      supportedOrientations={['portrait', 'landscape']}>
      <View style={styles.header}>
        <Pressable
          testID="onCloseBtn"
          style={styles.actionContainer}
          onPress={() => props.onClose()}>
          <Image source={CloseIcon} style={styles.actionIcon} />
        </Pressable>
      </View>

      {onLoad && <PdfTextAction text={t('pdfViewer.label_0')} />}

      {onLoadError && <PdfTextAction text={t('pdfViewer.label_1')} />}

      <PDFView
        fadeInDuration={250.0}
        style={{flex: 1}}
        resource={props.data}
        resourceType={resourceType}
        onLoad={() => {
          console.log(`PDF rendered from ${resourceType}`);
          setOnLoadError(false);
          setOnLoad(false);
        }}
        onError={error => {
          setOnLoad(false);
          setOnLoadError(true);
          console.log('Cannot render PDF', error);
        }}
      />
      {!onLoadError && (
        <View style={styles.footer}>
          <FooterShare
            onWhatsapp={() => sharePdf()}
            onMail={() => props.onEmail()}
            shareMail={props.shareMail}
            shareWhatsapp={props.shareWhatsapp}
          />
        </View>
      )}
    </Modal>
  );
};

PdfViewer.propTypes = {
  data: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  onEmail: PropTypes.func,
  shareMail: PropTypes.bool,
  shareWhatsapp: PropTypes.bool,
};

export default PdfViewer;
