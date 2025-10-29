package com.mivisatricot.teamquality;

import com.facebook.react.modules.network.OkHttpClientFactory;
import com.facebook.react.modules.network.OkHttpClientProvider;
import com.facebook.react.modules.network.ReactCookieJarContainer;

import java.util.concurrent.TimeUnit;

import okhttp3.CertificatePinner;
import okhttp3.OkHttpClient;

public class SSLPinnerFactory implements OkHttpClientFactory {

    private static String hostname = "*.tricard.cl";

    @Override
    public OkHttpClient createNewNetworkModuleClient() {
        CertificatePinner certificatePinner = new CertificatePinner.Builder()
                .add(hostname, "sha256/pF/2wXgSVWX4LNSY4l7gKadRaktC8AJF5uUcAk1rVbU=")
                .add(hostname, "sha256/39GYv4esaqYknfLETRYaxlAkUpJYSFqZg5do6aQfcv4=")
                .build();

        // Get a OkHttpClient builder with all the React Native defaults
        OkHttpClient.Builder clientBuilder = OkHttpClientProvider.createClientBuilder();

        return clientBuilder.certificatePinner(certificatePinner).build();
    }
}


