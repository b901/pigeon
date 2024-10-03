package com.pigeon

import expo.modules.ReactActivityDelegateWrapper
import android.os.Bundle
import com.facebook.react.ReactActivity
import com.facebook.react.ReactActivityDelegate
import com.facebook.react.ReactApplication
import com.facebook.react.ReactInstanceManager
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.fabricEnabled
import com.facebook.react.defaults.DefaultReactActivityDelegate
import com.zoontek.rnbootsplash.RNBootSplash
import android.content.Intent

class MainActivity : ReactActivity() {

    override fun getMainComponentName(): String = "pigeon"

    override fun createReactActivityDelegate(): ReactActivityDelegate {
        return ReactActivityDelegateWrapper(
            this,
            BuildConfig.IS_NEW_ARCHITECTURE_ENABLED,
            DefaultReactActivityDelegate(
                this,
                mainComponentName,
                fabricEnabled
            )
        )
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        RNBootSplash.init(this, R.style.BootTheme) // Initialize the splash screen
        super.onCreate(null) // Use super.onCreate(null) with react-native-screens
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)

        val reactApplication = application as ReactApplication
        val reactNativeHost = reactApplication.reactNativeHost
        val reactInstanceManager = reactNativeHost.reactInstanceManager

        reactInstanceManager.onNewIntent(intent)
    }
}
