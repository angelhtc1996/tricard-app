package com.mivisatricot.teamquality;

import android.app.Activity;
import android.content.BroadcastReceiver;
import android.content.Intent;
import android.os.Handler;
import android.util.Log;

import com.evergage.android.Campaign;
import com.evergage.android.CampaignHandler;
import com.evergage.android.Evergage;
import com.evergage.android.Screen;
import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.BaseActivityEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Iterator;

public class ISReactModule extends ReactContextBaseJavaModule {

    public ReactContext reactContext;
    //public ReactContext reactContext;

    public String tagName = "ISReactModule";
    public Activity mActivity;

    private final ActivityEventListener mActivityEventListener = new BaseActivityEventListener(){
        @Override
        public void onActivityResult(Activity activity, int requestCode, int resultCode, Intent data) {
            super.onActivityResult(activity, requestCode, resultCode, data);
        }
    };

    public ISReactModule(ReactApplicationContext reactAppContext){
        super(reactAppContext);
        this.reactContext = reactAppContext;
    }

    // public ISReactModule(Activity activity, ReactContext context){
    //    this.mActivity = activity;
    //    this.reactContext = context;
    // }

    /* Configuracion de handler. Se gatilla mensaje hacia RN mediante RCTDeviceEventEmitter */
    public void setupHandler(){
        Log.d(tagName, "SetupHandler!");
        Handler handler = new Handler(reactContext.getMainLooper());
        handler.post(new Runnable() {

            private Campaign activeCampaign;
            @Override
            public void run() {
                Screen screen = Evergage.getInstance().getScreenForActivity(getCurrentActivity());

                if(screen != null) {

                    CampaignHandler campHandler = campaign -> {
                        Log.d(tagName, "handleCampaign! " + campaign.getData());

                        if(this.activeCampaign != null && this.activeCampaign.equals(campaign)){
                            Log.d(tagName, "Ignoring campaign name " + campaign.getCampaignName() + " since equivalent content is already active");
                            return;
                        }

                        screen.trackImpression(campaign);

                        if(!campaign.isControlGroup()){
                            this.activeCampaign = campaign;
                            Log.d(tagName, "New active campaign name " + campaign.getCampaignName() +
                                    " for target " + campaign.getTarget() + " with data " + campaign.getData());

                            JSONObject data = null;
                            WritableMap params = Arguments.createMap();
                            try {
                                data = new JSONObject(String.valueOf(campaign.getData()));
                                Iterator<String> keys = data.keys();
                                while(keys.hasNext()) {
                                    String key = keys.next();
                                    params.putString(key, String.valueOf(data.get(key)));
                                }
                            } catch (JSONException e) {
                                e.printStackTrace();
                            }

                            Log.d(tagName,"Enviando data a react native " + campaign.getData());
                            //ReactContext reactContext = getReactNativeHost().getReactInstanceManager().getCurrentReactContext();
                            reactContext.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class).emit("onEmitCampaign", params);
                        }
                    };
                    Log.d(tagName, "Set Campaign Handler!");
                    screen.setCampaignHandler(campHandler, "testCampaign");
                }
            }
        });
    }

    @ReactMethod
    public void addListener(String eventName) {
        Log.d(tagName,"conf add Listener Android! event Name > " + eventName);
        setupHandler();
    }

    @ReactMethod
    public void removeListeners(Integer count) {
        // Remove upstream listeners, stop unnecessary background tasks
        Log.d(tagName, "Remove Listener android!");
    }

    @Override
    public String getName(){
        return tagName;
    }

    @ReactMethod
    public void setUser(String rut){
        Evergage evergage = Evergage.getInstance();
        evergage.setUserId(rut);
    }

    @ReactMethod
    public void getUser(Promise promise){
        Evergage evergage = Evergage.getInstance();
        promise.resolve(evergage.getUserId());
    }

    @ReactMethod
    public void setAttribute(String attribute, String value){
        Evergage evergage = Evergage.getInstance();
        evergage.setUserAttribute(attribute, value);
    }

    @ReactMethod
    public void clearAttribute(String attribute){
        Evergage evergage = Evergage.getInstance();
        evergage.setUserAttribute(attribute, null);
    }

    @ReactMethod
    public void trackAction(final String action){
        Handler handler = new Handler(reactContext.getMainLooper());
        handler.post(new Runnable() {
            @Override
            public void run() {
                Log.d(tagName, "Action: " + action);
                Screen screen = Evergage.getInstance().getScreenForActivity(getCurrentActivity());
                try{
                    screen.trackAction(action);
                } catch(Exception error){
                    Log.d(tagName, "Action Error: " + error.getMessage());
                }
            }
        });
    }
}
