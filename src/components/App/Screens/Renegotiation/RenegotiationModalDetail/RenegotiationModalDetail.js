import React, {useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import styles from './styles';
import {Modal, View, Text, Image, Pressable} from 'react-native';
import {useReduxSelector, useReduxDispatch} from 'store';

import 'i18n/i18n';
import {useTranslation} from 'react-i18next';

import Button from 'components/Shared/Buttons/Button/Button';
import Checkbox from 'components/Shared/Checkbox/Checkbox';
import ButtonInfo from 'components/Shared/Buttons/ButtonInfo/ButtonInfo';
import ModalInfo from 'components/Shared/ModalInfo/ModalInfo';
import ModalGeneralInfo from 'components/Shared/ModalGeneralInfo/ModalGeneralInfo';

import {setupInsurances} from 'store/modules/withdrawal/withdrawal.actions';
import {getInsurance} from 'services/WP/getInsurances';
import {currencyFormat} from 'utils/utils/currencyFormat';
import {validateArray} from 'utils/utils/validateArray';
import {percentFormat} from 'utils/utils/percentFormat';

import CloseIcon from 'assets/images/sidebar_close.webp';
import CONFIG from 'utils/config';

const RenegotiationModalDetail = props => {
  const {t} = useTranslation();

  const dispatch = useReduxDispatch();

  const [terms, setTerms] = useState(false);

  const insurances = useReduxSelector(state => state.withdrawal.insurances);
  const beginning = useReduxSelector(state => state.renegotiation.beginning);

  const [insuranceInfo, setInsuranceInfo] = useState(null);
  const [insuranceIndex, setInsuranceIndex] = useState(0);

  const [useCreditLifeInsurance, setUseCreditLifeInsurance] = useState(false);
  const [useLifeInsurance, setUseLifeInsurance] = useState(false);
  const [useUnemploymentInsurance, setUseunemploymentInsurance] =
    useState(false);

  const [creditLifeInsurance, setCreditLifeInsurance] = useState(false);
  const [lifeInsurance, setLifeInsurance] = useState(false);
  const [unemploymentInsurance, setUnemploymentInsurance] = useState(false);

  const [showModalInfo, setShowModalInfo] = useState(false);
  const [showModalGeneralInfo, setShowModalGeneralInfo] = useState(false);

  const handleSubmit = () => {
    // Se considera sólo seguro de degravamen por negocio, no se considera el resto
    const params = {
      plan: props.data.data,
      useCreditLifeInsurance,
    };
    props.onAction(params);
  };

  useEffect(() => {
    const setInsurances = async () => {
      try {
        await dispatch(setupInsurances()).unwrap();
        loadInsuranceInformation();
      } catch (_error) {
        // console.log(error.message);
      }
    };
    setInsurances();
  }, []);

  useEffect(() => {
    if (
      insurances != null &&
      insurances.code != null &&
      insurances.code === 0 &&
      insurances.insurances != null
    ) {
      const life =
        insurances.insurances.lifeInsuranceAvailable != null
          ? insurances.insurances.lifeInsuranceAvailable
          : false;
      const credit =
        insurances.insurances.creditLifeInsuranceAvailable != null
          ? insurances.insurances.creditLifeInsuranceAvailable
          : false;
      const unemployment =
        insurances.insurances.unemploymentInsuranceAvailable != null
          ? insurances.insurances.unemploymentInsuranceAvailable
          : false;

      setLifeInsurance(life);
      setCreditLifeInsurance(credit);
      setUnemploymentInsurance(unemployment);
    }
  }, [insurances]);

  const loadInsuranceInformation = async () => {
    try {
      const response = await getInsurance();
      if (validateArray(response)) {
        setInsuranceInfo(response);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Modal
      style={styles.container}
      animationType="slide"
      transparent
      visible={props.show}
      supportedOrientations={['portrait', 'landscape']}>
      <ModalInfo
        data={insuranceInfo}
        mode={insuranceIndex}
        show={showModalInfo}
        onCancel={() => setShowModalInfo(false)}
      />

      <ModalGeneralInfo
        title={t('renegotiations.requirements.title')}
        description={
          <View>
            <Text style={styles.description}>
              {t('renegotiations.requirements.req-1')}
            </Text>
            <Text style={styles.description}>
              {t('renegotiations.requirements.req-2')}
            </Text>
            <Text style={styles.description}>
              {t('renegotiations.requirements.req-3')}
            </Text>
            <Text style={styles.description}>
              {t('renegotiations.requirements.req-4')}
            </Text>
            <Text style={styles.description}>
              {t('renegotiations.requirements.req-5')}
            </Text>
          </View>
        }
        onCancel={() => setShowModalGeneralInfo(false)}
        show={showModalGeneralInfo}
      />

      <View style={styles.modalContainer}>
        <View style={styles.modalBody}>
          <View style={styles.content}>
            <Pressable
              testID="cancelBtn"
              style={styles.closeContainer}
              onPress={() => props.onCancel()}>
              <Image source={CloseIcon} style={styles.closeIcon} />
            </Pressable>
            <Text style={styles.title}>
              {t('renegotiations.step1.label_10')} {props.data.index}
            </Text>
            <View style={styles.infoContainer}>
              <View>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_0')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_1')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_2')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_3')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_11')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_6')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_12')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_13')}
                </Text>
                <Text style={[styles.summary, styles.textmb]}>
                  {t('renegotiations.step1.label_14')}
                </Text>
              </View>
              <View>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailTotalDebt'}>
                  {currencyFormat(
                    (beginning &&
                      beginning.balance &&
                      beginning.balance.totalDebt) ||
                      0,
                  )}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailMinimumInitialAmount'}>
                  {currencyFormat(
                    (beginning && beginning.minimumInitialAmount) || 0,
                  )}
                </Text>
                <Text
                  style={[
                    styles.headingAmount,
                    styles.textmb,
                    styles.alignNumber,
                  ]}
                  testID={'renegModalDetailFinancingAmount'}>
                  {currencyFormat(
                    (beginning && beginning.financingAmount) || 0,
                  )}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailDeferralName'}>
                  {(props.data &&
                    props.data.data &&
                    props.data.data.deferralName
                      .match(/(?:.*-\s+)([\w\s\d]+)(?:\s+\|.*)/)[1]
                      .trim()) ||
                    0}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailQuotas'}>
                  {(props.data && props.data.data && props.data.data.quotas) ||
                    0}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailQuotaAmount'}>
                  {currencyFormat(
                    (props.data &&
                      props.data.data &&
                      props.data.data.quotaAmount) ||
                      0,
                  )}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailTnm'}>
                  {props.data && props.data.data && props.data.data.tnm
                    ? percentFormat(props.data.data.tnm)
                    : '-- %'}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailCae'}>
                  {props.data && props.data.data && props.data.data.cae
                    ? percentFormat(props.data.data.cae)
                    : '-- %'}
                </Text>
                <Text
                  style={[styles.summary, styles.textmb, styles.alignNumber]}
                  testID={'renegModalDetailTotal'}>
                  {currencyFormat(
                    (props.data && props.data.data && props.data.data.total) ||
                      0,
                  )}
                </Text>
              </View>
            </View>

            <View>
              {creditLifeInsurance && (
                <View style={styles.insuranceContainer}>
                  <View style={styles.insuranceRow}>
                    <Checkbox
                      type={'square'}
                      active={useCreditLifeInsurance}
                      onChange={() => {
                        setInsuranceIndex(0);
                        setUseCreditLifeInsurance(!useCreditLifeInsurance);
                      }}
                    />
                    <Text style={[styles.summary, styles.ml]}>
                      {t('renegotiations.simulation1.label_6')}
                    </Text>
                  </View>

                  <View style={styles.insuranceRow}>
                    <ButtonInfo
                      onPress={() => setShowModalInfo(true)}
                      showLabel={true}
                    />
                  </View>
                </View>
              )}

              {unemploymentInsurance && (
                <View style={styles.insuranceContainer}>
                  <View style={styles.insuranceRow}>
                    <Checkbox
                      type={'square'}
                      active={useUnemploymentInsurance}
                      onChange={() => {
                        setInsuranceIndex(1);
                        setUseunemploymentInsurance(!useUnemploymentInsurance);
                      }}
                    />
                    <Text style={[styles.summary, styles.ml]}>
                      {t('renegotiations.simulation1.label_7')}
                    </Text>
                  </View>

                  <View style={styles.insuranceRow}>
                    <ButtonInfo
                      onPress={() => setShowModalInfo(true)}
                      showLabel={true}
                    />
                  </View>
                </View>
              )}

              {lifeInsurance && (
                <View style={styles.insuranceContainer}>
                  <View style={styles.insuranceRow}>
                    <Checkbox
                      type={'square'}
                      active={useLifeInsurance}
                      onChange={() => {
                        setInsuranceIndex(2);
                        setUseLifeInsurance(!useLifeInsurance);
                      }}
                    />
                    <Text style={[styles.summary, styles.ml]}>
                      {t('renegotiations.simulation1.label_8')}
                    </Text>
                  </View>

                  <View style={styles.insuranceRow}>
                    <ButtonInfo
                      onPress={() => setShowModalInfo(true)}
                      showLabel={true}
                    />
                  </View>
                </View>
              )}
            </View>

            <View style={[styles.termsContainer, styles.content]}>
              <Checkbox
                testID={'term'}
                type={'square'}
                active={terms}
                onChange={() => setTerms(!terms)}
              />
              <View style={styles.termsText}>
                <Text>
                  <Text style={styles.summary}>
                    {t('renegotiations.simulation2.label_10')}
                  </Text>
                  <Pressable onPress={() => setShowModalGeneralInfo(true)}>
                    <Text style={styles.headingAmount}>
                      {t('renegotiations.simulation2.label_11')}
                    </Text>
                  </Pressable>
                </Text>
              </View>
            </View>

            <View style={styles.button}>
              <Button
                testID={`renegBtn-${props.data.index}`}
                onPress={handleSubmit}
                text={t('renegotiations.step1.btn_1')}
                variant={'primary'}
                state={terms ? CONFIG.BTNSTATE[0] : CONFIG.BTNSTATE[1]}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

RenegotiationModalDetail.propTypes = {
  show: PropTypes.bool.isRequired,
  data: PropTypes.object.isRequired,
  onCancel: PropTypes.func.isRequired,
  onAction: PropTypes.func.isRequired,
};

export default RenegotiationModalDetail;
