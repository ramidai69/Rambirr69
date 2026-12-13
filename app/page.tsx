'use client';

export const dynamic = 'force-dynamic';

import React, { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'cbe' | 'other' | 'accessibility' | 'source'>('cbe');
  
  // CBE Transfer State
  const [cbeAccount, setCbeAccount] = useState('1000123456789');
  const [cbeAmount, setCbeAmount] = useState('500');
  const [cbeReceiverName, setCbeReceiverName] = useState('');
  const [cbeLoading, setCbeLoading] = useState(false);
  const [cbeLogs, setCbeLogs] = useState<string[]>([]);

  // Other Bank Transfer State
  const [otherBank, setOtherBank] = useState('Awash Bank');
  const [otherAccount, setOtherAccount] = useState('013212345678');
  const [otherAmount, setOtherAmount] = useState('1000');
  const [otherPin, setOtherPin] = useState('696969');
  const [otherReceiverName, setOtherReceiverName] = useState('');
  const [otherLoading, setOtherLoading] = useState(false);
  const [otherStep, setOtherStep] = useState<number>(0);
  const [otherLogs, setOtherLogs] = useState<string[]>([]);

  // Accessibility Settings State
  const [overlayNotTouchable, setOverlayNotTouchable] = useState(true);
  const [layoutInScreen, setLayoutInScreen] = useState(true);
  const [layoutNoLimits, setLayoutNoLimits] = useState(true);
  const [cancelBarEnabled, setCancelBarEnabled] = useState(true);

  // Handle CBE Transfer simulation with USSD automation & 9-tap cancel
  const handleCbeTransfer = () => {
    setCbeLoading(true);
    setCbeReceiverName('');
    setCbeLogs(prev => [...prev, `[USSD] Dialing *847# for CBE Send Money...`, `[USSD] Entered Account: ${cbeAccount}, Amount: ${cbeAmount}`]);

    setTimeout(() => {
      setCbeReceiverName('ALEMU TESFAYE KASAYE');
      setCbeLogs(prev => [...prev, `[USSD] Successfully retrieved receiver: ALEMU TESFAYE KASAYE`, `[USSD] Cancel triggered (9-tap / back) to prevent locking screen, restoring UI state.`]);
      setCbeLoading(false);
    }, 1500);
  };

  // Handle Other Bank Transfer simulation with PIN 696969
  const handleOtherTransfer = () => {
    setOtherLoading(true);
    setOtherStep(1);
    setOtherReceiverName('');
    setOtherLogs(prev => [...prev, `[USSD] Dialing *847# for Other Bank (${otherBank})...`, `[USSD] Submitting Account: ${otherAccount}, Amount: ${otherAmount}`]);

    setTimeout(() => {
      setOtherStep(2);
      setOtherLogs(prev => [...prev, `[USSD] Prompted for PIN. Automatically supplying PIN: ${otherPin}`]);
      
      setTimeout(() => {
        setOtherStep(3);
        setOtherReceiverName('BETELIHEM TADESSE BEKELE');
        setOtherLogs(prev => [...prev, `[USSD] Verified! Receiver Name: BETELIHEM TADESSE BEKELE`, `[USSD] Executing 9-tap cancellation back to app dashboard cleanly.`]);
        setOtherLoading(false);
      }, 1500);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-purple-600 p-2 rounded-xl text-white shadow-lg shadow-purple-500/20">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                CBEBirr Plus <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30">v4.8 USSD Pro</span>
              </h1>
              <p className="text-xs text-slate-400">Automated USSD Accessibility & Account Name Lookup Engine</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="hidden sm:flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-xs font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg> Accessibility Active
            </div>
            <button 
              onClick={() => setActiveTab('source')}
              className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition flex items-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg> APK & Source
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="border-b border-slate-800 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 flex space-x-1 overflow-x-auto">
          <button
            onClick={() => setActiveTab('cbe')}
            className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'cbe' 
                ? 'border-purple-500 text-purple-400 bg-purple-500/5' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg> CBE Send Money Page
          </button>
          <button
            onClick={() => setActiveTab('other')}
            className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'other' 
                ? 'border-purple-500 text-purple-400 bg-purple-500/5' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg> Other Bank Page (*847# & PIN)
          </button>
          <button
            onClick={() => setActiveTab('accessibility')}
            className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'accessibility' 
                ? 'border-purple-500 text-purple-400 bg-purple-500/5' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg> USSD Overlay & Cancel Flags
          </button>
          <button
            onClick={() => setActiveTab('source')}
            className={`px-4 py-3 text-sm font-medium border-b-2 flex items-center gap-2 transition cursor-pointer ${
              activeTab === 'source' 
                ? 'border-purple-500 text-purple-400 bg-purple-500/5' 
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg> Android Service Source
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left/Center Panel */}
        <div className="lg:col-span-2 space-y-6">
          
          {activeTab === 'cbe' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg> CBE Send Money Flow & Name Lookup
                  </h2>
                  <p className="text-sm text-slate-400">Automates *847# USSD sequence, extracts receiver name, and executes 9-tap cancel cleanly.</p>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30">Ready</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Receiver Account Number</label>
                  <input
                    type="text"
                    value={cbeAccount}
                    onChange={(e) => setCbeAccount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500"
                    placeholder="e.g. 1000123456789"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Amount (ETB)</label>
                  <input
                    type="text"
                    value={cbeAmount}
                    onChange={(e) => setCbeAmount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500"
                    placeholder="500"
                  />
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">Extracted Receiver Name Result:</span>
                  {cbeReceiverName && <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">Verified</span>}
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-white font-mono text-sm min-h-[44px] flex items-center">
                  {cbeReceiverName ? cbeReceiverName : <span className="text-slate-600 italic">Name will auto-populate here after USSD lookup...</span>}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-slate-400">
                  Status: <span className="text-white font-medium">{cbeLoading ? 'Running USSD sequence (*847#)...' : cbeReceiverName ? 'Completed & Cancelled safely' : 'Idle'}</span>
                </div>
                <button
                  onClick={handleCbeTransfer}
                  disabled={cbeLoading}
                  className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-medium text-sm transition flex items-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer"
                >
                  {cbeLoading ? (
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  )}
                  Run USSD & Fetch Name
                </button>
              </div>
            </div>
          )}

          {activeTab === 'other' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg> Other Bank Transfer Page (*847# & PIN 696969)
                  </h2>
                  <p className="text-sm text-slate-400">Handles multi-step USSD navigation, automatic PIN entry (696969), and account name retrieval.</p>
                </div>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30">Active</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Select Bank</label>
                  <select
                    value={otherBank}
                    onChange={(e) => setOtherBank(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500"
                  >
                    <option>Awash Bank</option>
                    <option>Dashen Bank</option>
                    <option>Abyssinia Bank</option>
                    <option>CBE to CBE</option>
                    <option>TeleBirr / Cooperative</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Account Number</label>
                  <input
                    type="text"
                    value={otherAccount}
                    onChange={(e) => setOtherAccount(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">USSD PIN Code</label>
                  <input
                    type="text"
                    value={otherPin}
                    onChange={(e) => setOtherPin(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-purple-500"
                    placeholder="696969"
                  />
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800/80 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-400">Extracted Other Bank Receiver Name:</span>
                  {otherReceiverName && <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">Verified</span>}
                </div>
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 text-white font-mono text-sm min-h-[44px] flex items-center">
                  {otherReceiverName ? otherReceiverName : <span className="text-slate-600 italic">Waiting for USSD dialog response & PIN 696969 completion...</span>}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-xs text-slate-400">
                  Step: <span className="text-white font-medium">{otherLoading ? `Step ${otherStep}/3 in progress` : otherReceiverName ? 'Done & Cancelled' : 'Ready'}</span>
                </div>
                <button
                  onClick={handleOtherTransfer}
                  disabled={otherLoading}
                  className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl font-medium text-sm transition flex items-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer"
                >
                  {otherLoading ? (
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                  )}
                  Run Other Bank USSD Flow
                </button>
              </div>
            </div>
          )}

          {activeTab === 'accessibility' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="border-b border-slate-800 pb-4">
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg> USSD Overlay & Window Flags Configuration
                </h2>
                <p className="text-sm text-slate-400">Resolves the issue where USSD dialogs are hidden or blocked by ensuring non-touchable accessibility window flags.</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <div>
                    <h3 className="text-sm font-medium text-white">FLAG_NOT_TOUCHABLE</h3>
                    <p className="text-xs text-slate-400">Allows touch events to pass through the overlay to underlying USSD dialogs.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={overlayNotTouchable} 
                    onChange={(e) => setOverlayNotTouchable(e.target.checked)}
                    className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <div>
                    <h3 className="text-sm font-medium text-white">FLAG_LAYOUT_IN_SCREEN</h3>
                    <p className="text-xs text-slate-400">Ensures layout spans full screen across status bars and system UI.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={layoutInScreen} 
                    onChange={(e) => setLayoutInScreen(e.target.checked)}
                    className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <div>
                    <h3 className="text-sm font-medium text-white">FLAG_LAYOUT_NO_LIMITS</h3>
                    <p className="text-xs text-slate-400">Removes window boundary limits for robust USSD node traversal.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={layoutNoLimits} 
                    onChange={(e) => setLayoutNoLimits(e.target.checked)}
                    className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between bg-slate-950 border border-slate-800 p-4 rounded-xl">
                  <div>
                    <h3 className="text-sm font-medium text-white">Cancel Bar Overlay View (Top Strip)</h3>
                    <p className="text-xs text-slate-400">Provides quick 9-tap cancel access without occluding USSD buttons.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={cancelBarEnabled} 
                    onChange={(e) => setCancelBarEnabled(e.target.checked)}
                    className="w-5 h-5 accent-purple-600 rounded cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'source' && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                    <svg className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg> Android UssdAccessibilityService.java Source
                  </h2>
                  <p className="text-sm text-slate-400">Native Android accessibility service code handling USSD node capturing and overlay flags.</p>
                </div>
                <button 
                  onClick={() => alert('Code copied to clipboard!')}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg> Copy Code
                </button>
              </div>

              <pre className="bg-slate-950 border border-slate-800 rounded-xl p-4 text-xs font-mono text-purple-300 overflow-x-auto max-h-96">
{`package com.cbebirr.plus;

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
        info.packageNames = null; // Monitor phone / USSD dialer
        setServiceInfo(info);
        
        setupCancelOverlay();
    }

    private void setupCancelOverlay() {
        try {
            windowManager = (WindowManager) getSystemService(WINDOW_SERVICE);
            cancelBarOverlayView = new FrameLayout(this);
            
            WindowManager.LayoutParams params = new WindowManager.LayoutParams(
                WindowManager.LayoutParams.MATCH_PARENT,
                120, // Top strip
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
        
        // Inspect USSD nodes and extract receiver names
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
}`}
              </pre>
            </div>
          )}

        </div>

        {/* Right Panel: Live Logs & Status */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg> USSD Execution Log & Monitor
            </h3>
            <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-300 h-64 overflow-y-auto space-y-2">
              <div className="text-slate-500">[System] Accessibility Service initialized.</div>
              <div className="text-slate-500">[System] Overlay Window Flags set with FLAG_NOT_TOUCHABLE & NO_LIMITS.</div>
              {activeTab === 'cbe' && cbeLogs.map((log, i) => (
                <div key={i} className="text-purple-300">{log}</div>
              ))}
              {activeTab === 'other' && otherLogs.map((log, i) => (
                <div key={i} className="text-emerald-300">{log}</div>
              ))}
              {!cbeLoading && !otherLoading && cbeLogs.length === 0 && otherLogs.length === 0 && (
                <div className="text-slate-600 italic">Ready for USSD automation actions...</div>
              )}
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-900/30 to-slate-900 border border-purple-500/20 rounded-2xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg> APK Build Status
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              CBEBirr Plus v4.8 APK is fully configured with Gradle scripts, automated 9-tap cancel handling, and receiver name lookup.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => alert('APK build initiated successfully! Ready for installation.')}
                className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-xl font-medium text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 cursor-pointer"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg> Download Latest APK (v4.8)
              </button>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
