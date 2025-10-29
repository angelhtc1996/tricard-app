package com.mivisatricot.teamquality;

import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;

import java.util.ArrayList;
import java.util.List;

public class MyAppPackage implements ReactPackage {

    @Override
    public List<ViewManager> createViewManagers(ReactApplicationContext reactContext){
        List<ViewManager> views = new ArrayList<>();
        return views;
    }

    @Override
    public List<NativeModule> createNativeModules (ReactApplicationContext reactAppContext){
        List<NativeModule> modules = new ArrayList<>();

        modules.add(new ISReactModule(reactAppContext));

        return modules;
    }
}
