package com.mivisatricot.teamquality;

import android.app.Application;
import android.content.Context;

import com.evergage.android.ClientConfiguration;
import com.evergage.android.Evergage;
import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.config.ReactFeatureFlags;
import com.facebook.soloader.SoLoader;
import com.facebook.react.modules.network.OkHttpClientProvider;
import com.salesforce.marketingcloud.MarketingCloudConfig;
import com.salesforce.marketingcloud.MarketingCloudSdk;
import com.mivisatricot.teamquality.newarchitecture.MainApplicationReactNativeHost;
import java.lang.reflect.InvocationTargetException;
import java.util.List;
import android.util.Log;

import com.facebook.react.bridge.JSIModulePackage;
import com.salesforce.marketingcloud.notifications.NotificationCustomizationOptions;
import com.swmansion.reanimated.ReanimatedJSIModulePackage;


public class MainApplication extends Application implements ReactApplication {

  private final ReactNativeHost mReactNativeHost =
      new ReactNativeHost(this) {
        @Override
        public boolean getUseDeveloperSupport() {
          return BuildConfig.DEBUG;
        }

        @Override
        protected List<ReactPackage> getPackages() {
          @SuppressWarnings("UnnecessaryLocalVariable")
          List<ReactPackage> packages = new PackageList(this).getPackages();
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // packages.add(new MyReactNativePackage());
          packages.add(new MyAppPackage());
          return packages;
        }

        @Override
        protected String getJSMainModuleName() {
          return "index";
        }

        @Override
        protected JSIModulePackage getJSIModulePackage() {
          return new ReanimatedJSIModulePackage();
        }
      };

  private final ReactNativeHost mNewArchitectureNativeHost =
      new MainApplicationReactNativeHost(this);

  @Override
  public ReactNativeHost getReactNativeHost() {
    if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
      return mNewArchitectureNativeHost;
    } else {
      return mReactNativeHost;
    }
  }

  @Override
  public void onCreate() {
    super.onCreate();
    // If you opted-in for the New Architecture, we enable the TurboModule system
    ReactFeatureFlags.useTurboModules = BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
    SoLoader.init(this, /* native exopackage */ false);

    // Provide a client factory to React Native's OkHttpClientProvider and it will
		// use it instead of the default one.
		OkHttpClientProvider.setOkHttpClientFactory(new SSLPinnerFactory());

		MarketingCloudSdk.init(this,
				MarketingCloudConfig.builder().setApplicationId(BuildConfig.APPLICATIONID)
						.setAccessToken(BuildConfig.ACCESSTOKEN).setSenderId("791813528757")
						.setMarketingCloudServerUrl("https://mc48lcvwgybtt6-3jrc7wcjrv9hq.device.marketingcloudapis.com/")
						.setNotificationCustomizationOptions(NotificationCustomizationOptions.create(R.drawable.ic_notification))
						.setAnalyticsEnabled(true).setMid("526000954").build(this),
				initializationStatus -> Log.e("INIT", initializationStatus.toString()));

		Evergage.initialize(this);
		Evergage evergage = Evergage.getInstance();

		evergage.start(new ClientConfiguration.Builder()
				.account("tricotsa")
				.dataset(BuildConfig.DATASET)
				.usePushNotifications(true)
				.build());

    initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
  }

  /**
   * Loads Flipper in React Native templates. Call this in the onCreate method with something like
   * initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
   *
   * @param context
   * @param reactInstanceManager
   */
  private static void initializeFlipper(
      Context context, ReactInstanceManager reactInstanceManager) {
    if (BuildConfig.DEBUG) {
      try {
        /*
         We use reflection here to pick up the class that initializes Flipper,
        since Flipper library is not available in release mode
        */
        Class<?> aClass = Class.forName("com.mivisatricot.teamquality.ReactNativeFlipper");
        aClass
            .getMethod("initializeFlipper", Context.class, ReactInstanceManager.class)
            .invoke(null, context, reactInstanceManager);
      } catch (ClassNotFoundException e) {
        e.printStackTrace();
      } catch (NoSuchMethodException e) {
        e.printStackTrace();
      } catch (IllegalAccessException e) {
        e.printStackTrace();
      } catch (InvocationTargetException e) {
        e.printStackTrace();
      }
    }
  }
}
