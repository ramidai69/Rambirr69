package com.cbebirr.plus;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.AccessibilityServiceInfo;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;
import android.view.WindowManager;
import android.view.Gravity;
import android.graphics.PixelFormat;
import android.widget.FrameLayout;
import android.util.Log;

public class UssdAccessibilityService extends AccessibilityService {
    private static final String TAG = "CBE_USSD_SERVICE";
    private WindowManager windowManager;
    private FrameLayout cancelBarOverlayView;

    @Override
    protected void onServiceConnected() {
        super.onServiceConnected();
        Log.d(TAG, "UssdAccessibilityService Connected successfully");
        
        AccessibilityServiceInfo info = new AccessibilityServiceInfo();
        info.eventTypes = AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED | 
                          AccessibilityEvent.TYPE_WINDOW_CONTENT_CHANGED;
        info.feedbackType = AccessibilityServiceInfo.FEEDBACK_GENERIC;
        info.flags = AccessibilityServiceInfo.FLAG_INCLUDE_NOT_IMPORTANT_VIEWS |
                     AccessibilityServiceInfo.FLAG_RETRIEVE_INTERACTIVE_WINDOWS;
        info.packageNames = null;
        setServiceInfo(info);
        
        setupCancelOverlay();
    }

    private void setupCancelOverlay() {
        try {
            windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
            cancelBarOverlayView = new FrameLayout(this);
            
            WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT,
                120,
                WindowManager.LayoutParams.TYPE_ACCESSIBILITY_OVERLAY,
                WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE |
                WindowManager.LayoutParams.FLAG_LAYOUT_IN_SCREEN |
                WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS |
                WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE,
                PixelFormat.TRANSLUCENT
            );
            params.gravity = Gravity.TOP | Gravity.CENTER_HORIZONTAL;
            windowManager.addView(cancelBarOverlayView, params);
        } catch (Exception e) {
            Log.e(TAG, "Error setting up overlay", e);
        }
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {
        AccessibilityNodeInfo rootNode = getRootInActiveWindow();
        if (rootNode == null) return;
        inspectNodeForReceiverName(rootNode);
    }

    private void inspectNodeForReceiverName(AccessibilityNodeInfo node) {
        if (node == null) return;
        CharSequence text = node.getText();
        if (text != null && (text.toString().contains("Name:") || text.toString().contains("Account"))) {
            Log.d(TAG, "Found USSD text node: " + text.toString());
        }
        for (int i = 0; i < node.getChildCount(); i++) {
            inspectNodeForReceiverName(node.getChild(i));
        }
    }

    @Override
    public void onInterrupt() {
        Log.d(TAG, "UssdAccessibilityService Interrupted");
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        if (windowManager != null && cancelBarOverlayView != null) {
            try { windowManager.removeView(cancelBarOverlayView); } catch (Exception ignored) {}
        }
    }
}
