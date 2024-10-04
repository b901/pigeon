package com.pigeon

import android.app.Activity
import android.content.Intent
import android.os.Bundle

class ShareReceiverActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val incomingIntent = intent

        val mainActivityIntent = Intent(this, MainActivity::class.java).apply {
            action = incomingIntent?.action
            type = incomingIntent?.type

            incomingIntent?.extras?.let { putExtras(it) }

            addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        }

        startActivity(mainActivityIntent)

        finish()
    }
}
