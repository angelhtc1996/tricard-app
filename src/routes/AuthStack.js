import React from 'react';

import {createStackNavigator} from '@react-navigation/stack';

import BackIcon from 'components/Shared/Header/BackIcon/BackIcon';
import HeaderLogo from 'components/Shared/Header/HeaderLogo/HeaderLogo';
import HeaderTitle from 'components/Shared/Header/HeaderTitle/HeaderTitle';

import LoginScreen from 'screens/Auth/Login/Login';
import RecoverPasswordScreen from 'screens/Auth/RecoverPassword/RecoverPassword';
import CreateNewPasswordScreen from 'screens/Auth/CreateNewPassword/CreateNewPassword';
import BranchesScreen from 'screens/App/Home/Branches/Branches';
import BranchesMapScreen from 'screens/App/Home/Branches/BranchesMap';

const Stack = createStackNavigator();

const AuthStack = () => (
  <Stack.Navigator
    initialRouteName="Login"
    screenOptions={{
      headerTitleAlign: 'center',
      headerTransparent: false,
    }}>
    <Stack.Screen
      name="Login"
      component={LoginScreen}
      options={{
        animationEnabled: false,
        headerShown: false,
        gestureEnabled: false,
      }}
    />

    <Stack.Screen
      name="RecoverPassword"
      component={RecoverPasswordScreen}
      options={{
        animationEnabled: false,
        headerBackImage: () => <BackIcon />,
        headerTransparent: true,
        headerBackTitle: () => null,
        headerTitle: () => <HeaderLogo />,
      }}
    />

    <Stack.Screen
      name="CreateNewPassword"
      component={CreateNewPasswordScreen}
      options={{
        animationEnabled: false,
        headerBackTitle: () => null,
        headerBackImage: () => <BackIcon />,
        headerTransparent: true,
        headerTitle: () => <HeaderLogo />,
        gestureEnabled: false,
      }}
    />

    <Stack.Screen
      name="Branch"
      component={BranchesScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: () => <HeaderTitle title="Sucursales" />,
        animationEnabled: false,
      }}
    />

    <Stack.Screen
      name="BranchesMap"
      component={BranchesMapScreen}
      options={{
        headerBackImage: () => <BackIcon />,
        headerBackTitle: () => null,
        headerTitle: () => <HeaderTitle title="Sucursales" />,
        animationEnabled: false,
      }}
    />
  </Stack.Navigator>
);

export default AuthStack;
