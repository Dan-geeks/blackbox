'use client';

import { useState } from 'react';
import { signInWithPopup, GoogleAuthProvider, signOut, User } from 'firebase/auth';
import { doc, getDoc, deleteDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';

export default function PrivacyPolicy() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = async () => {
    try {
      setLoading(true);
      setError('');
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      setUser(result.user);
      setMessage('Signed in successfully! You can now delete your data.');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(`Sign-in failed: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteData = async () => {
    if (!user || !user.email) {
      setError('Please sign in first');
      return;
    }

    const confirmed = window.confirm(
      '⚠️ WARNING: This will permanently delete all your data including:\n\n' +
      '• Account information\n' +
      '• Subscription history\n' +
      '• Preferences\n\n' +
      'This action CANNOT be undone. Are you sure?'
    );

    if (!confirmed) return;

    try {
      setLoading(true);
      setError('');
      setMessage('');

      const email = user.email;

      // Delete from Firestore 'users' collection
      const userDocRef = doc(db, 'users', email);
      const userDoc = await getDoc(userDocRef);

      if (userDoc.exists()) {
        await deleteDoc(userDocRef);
        console.log('User document deleted from Firestore');
      } else {
        console.log('No user document found in Firestore');
      }

      // Delete Firebase Auth account
      await user.delete();

      setMessage('✅ Your data has been permanently deleted. You will be signed out.');

      setTimeout(async () => {
        await signOut(auth);
        setUser(null);
      }, 2000);

    } catch (err) {
      console.error('Deletion error:', err);

      if (err && typeof err === 'object' && 'code' in err && err.code === 'auth/requires-recent-login') {
        setError('For security, please sign out and sign in again before deleting your data.');
      } else {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
        setError(`Deletion failed: ${errorMessage}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setMessage('');
      setError('');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(`Sign-out failed: ${errorMessage}`);
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#667eea] to-[#764ba2] p-5">
      <div className="max-w-[900px] mx-auto bg-white rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] overflow-hidden">
        {/* Header */}
        <header className="bg-gradient-to-br from-[#1e3a8a] to-[#3b82f6] text-white py-16 px-10 text-center">
          <h1 className="text-5xl mb-2.5 font-bold">🔒 Privacy Policy</h1>
          <p className="text-lg opacity-90">BlackBox VPN - Your Privacy is Our Priority</p>
        </header>

        {/* Content */}
        <div className="py-12 px-10">
          <div className="bg-[#f0f9ff] border-l-4 border-[#3b82f6] py-4 px-5 mb-10 rounded text-[#1e40af] font-medium">
            📅 Last Updated: January 4, 2025
          </div>

          <p className="mb-4 text-lg">
            Welcome to BlackBox VPN. We are committed to protecting your privacy and being transparent about our data practices. This Privacy Policy explains how we collect, use, and protect your information.
          </p>

          <div className="bg-[#ecfdf5] border-l-4 border-[#10b981] p-5 my-6 rounded">
            <strong className="text-[#065f46] text-lg">🛡️ Our Core Privacy Commitment:</strong>
            <p className="mb-4 text-lg">
              BlackBox VPN is built on a foundation of privacy. We do not log your browsing activity, DNS queries, or connection timestamps. Your online activity is your business, not ours.
            </p>
          </div>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            1. Information We Collect
          </h2>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">1.1 Information We DO NOT Collect</h3>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              ❌ <strong className="text-[#1e3a8a]">Browsing History:</strong> We do not track or log websites you visit
            </li>
            <li className="mb-2.5 text-lg">
              ❌ <strong className="text-[#1e3a8a]">DNS Queries:</strong> We do not monitor your DNS requests
            </li>
            <li className="mb-2.5 text-lg">
              ❌ <strong className="text-[#1e3a8a]">Connection Timestamps:</strong> We do not log when you connect or disconnect
            </li>
            <li className="mb-2.5 text-lg">
              ❌ <strong className="text-[#1e3a8a]">IP Address Logs:</strong> We do not keep logs of your real IP address
            </li>
            <li className="mb-2.5 text-lg">
              ❌ <strong className="text-[#1e3a8a]">Bandwidth Usage:</strong> We do not track your data consumption
            </li>
            <li className="mb-2.5 text-lg">
              ❌ <strong className="text-[#1e3a8a]">Traffic Inspection:</strong> We do not inspect or modify your internet traffic
            </li>
          </ul>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">1.2 Information We DO Collect</h3>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Account Information:</strong> Email address (only if you sign up via email)
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Google Account Info:</strong> Basic profile information (name, email) if you sign in with Google
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Payment Information:</strong> Managed entirely by Google Play Billing (we never see your payment details)
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Device Information:</strong> Device model, Android version (for technical support and compatibility)
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Crash Reports:</strong> Anonymous technical data when the app crashes (to fix bugs)
            </li>
          </ul>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            2. How We Use Your Information
          </h2>

          <p className="mb-4 text-lg">The minimal information we collect is used only for:</p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              🔐 <strong className="text-[#1e3a8a]">Authentication:</strong> Verifying your identity when you sign in
            </li>
            <li className="mb-2.5 text-lg">
              💳 <strong className="text-[#1e3a8a]">Subscription Management:</strong> Managing your premium subscription status
            </li>
            <li className="mb-2.5 text-lg">
              🛠️ <strong className="text-[#1e3a8a]">Technical Support:</strong> Troubleshooting issues and providing customer support
            </li>
            <li className="mb-2.5 text-lg">
              📊 <strong className="text-[#1e3a8a]">Service Improvement:</strong> Fixing bugs and improving app performance
            </li>
            <li className="mb-2.5 text-lg">
              📧 <strong className="text-[#1e3a8a]">Important Updates:</strong> Sending critical service notifications (you can opt out of marketing emails)
            </li>
          </ul>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            3. VPN Technology & Data Flow
          </h2>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">3.1 WireGuard Protocol</h3>
          <p className="mb-4 text-lg">
            BlackBox VPN uses the <strong className="text-[#1e3a8a]">WireGuard®</strong> protocol, a modern, high-performance VPN solution that is:
          </p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              🚀 <strong className="text-[#1e3a8a]">Fast:</strong> Minimal overhead for maximum speed
            </li>
            <li className="mb-2.5 text-lg">
              🔒 <strong className="text-[#1e3a8a]">Secure:</strong> State-of-the-art cryptography
            </li>
            <li className="mb-2.5 text-lg">
              🪶 <strong className="text-[#1e3a8a]">Lightweight:</strong> Small codebase means fewer vulnerabilities
            </li>
            <li className="mb-2.5 text-lg">
              🔓 <strong className="text-[#1e3a8a]">Open Source:</strong> Independently audited and verified
            </li>
          </ul>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">3.2 What Happens to Your Data</h3>
          <ol className="ml-6 mb-5 list-decimal">
            <li className="mb-2.5 text-lg">Your device encrypts all internet traffic using WireGuard</li>
            <li className="mb-2.5 text-lg">Encrypted data is sent to our VPN servers</li>
            <li className="mb-2.5 text-lg">Our servers decrypt and forward your requests to the internet</li>
            <li className="mb-2.5 text-lg">Responses are encrypted and sent back to you</li>
            <li className="mb-2.5 text-lg">
              <strong className="text-[#1e3a8a]">No logs are kept of this process</strong>
            </li>
          </ol>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            4. Third-Party Services
          </h2>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">4.1 Google Play Billing</h3>
          <p className="mb-4 text-lg">
            All payment processing is handled by Google Play. We never see or store your credit card information. Google Play&apos;s privacy policy applies to payment data:{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-[#3b82f6] hover:underline">
              Google Privacy Policy
            </a>
          </p>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">4.2 Firebase (Google)</h3>
          <p className="mb-4 text-lg">We use Google Firebase Firestore to:</p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">Store VPN server configurations (IP addresses, public keys)</li>
            <li className="mb-2.5 text-lg">Sync your subscription status across devices</li>
            <li className="mb-2.5 text-lg">Manage authentication</li>
          </ul>
          <p className="mb-4 text-lg">Firebase data is encrypted and follows Google&apos;s security standards.</p>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">4.3 IP Geolocation Services</h3>
          <p className="mb-4 text-lg">
            We use <code className="bg-gray-100 px-1.5 py-0.5 rounded">ipwho.is</code> to display your current IP address and country. This is done locally on your device and we do not receive this information.
          </p>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            5. Data Storage & Security
          </h2>

          <div className="bg-[#ecfdf5] border-l-4 border-[#10b981] p-5 my-6 rounded">
            <strong className="text-[#065f46] text-lg">🔐 Security Measures:</strong>
            <ul className="ml-6 mt-2.5 mb-0 list-disc">
              <li className="mb-2.5 text-lg">All data transmission uses TLS/SSL encryption</li>
              <li className="mb-2.5 text-lg">VPN servers are hardened and regularly updated</li>
              <li className="mb-2.5 text-lg">Access to our systems is restricted and monitored</li>
              <li className="mb-2.5 text-lg">We use industry-standard encryption (ChaCha20, Poly1305)</li>
            </ul>
          </div>

          <h3 className="text-[#3b82f6] text-xl mt-8 mb-4">5.1 Data Retention</h3>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              <strong className="text-[#1e3a8a]">Account Data:</strong> Retained while your account is active + 30 days after deletion
            </li>
            <li className="mb-2.5 text-lg">
              <strong className="text-[#1e3a8a]">Subscription Data:</strong> Managed by Google Play, subject to their retention policies
            </li>
            <li className="mb-2.5 text-lg">
              <strong className="text-[#1e3a8a]">Crash Reports:</strong> Kept for 90 days for debugging purposes
            </li>
            <li className="mb-2.5 text-lg">
              <strong className="text-[#1e3a8a]">Connection Logs:</strong> Not collected or stored
            </li>
          </ul>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            6. Your Privacy Rights
          </h2>

          <p className="mb-4 text-lg">You have the right to:</p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Access:</strong> Request a copy of your data
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Correction:</strong> Update incorrect information
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Deletion:</strong> Request permanent deletion of your account and data
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Portability:</strong> Export your data in a machine-readable format
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Opt-Out:</strong> Unsubscribe from marketing communications
            </li>
            <li className="mb-2.5 text-lg">
              ✅ <strong className="text-[#1e3a8a]">Withdraw Consent:</strong> Revoke permissions at any time
            </li>
          </ul>

          <p className="mb-4 text-lg">
            To exercise these rights, contact us at{" "}
            <a href="mailto:privacy@blackboxvpn.com" className="text-[#3b82f6] hover:underline">
              privacy@blackboxvpn.com
            </a>
          </p>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            7. Children&apos;s Privacy
          </h2>

          <div className="bg-[#fef3c7] border-l-4 border-[#f59e0b] p-5 my-6 rounded">
            <strong className="text-lg">⚠️ Age Requirement:</strong>
            <p className="mb-4 text-lg">
              BlackBox VPN is not intended for children under 13 years of age. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us immediately.
            </p>
          </div>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            8. International Data Transfers
          </h2>

          <p className="mb-4 text-lg">Your data may be processed in countries outside your region, including:</p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">United States (Firebase servers)</li>
            <li className="mb-2.5 text-lg">European Union (VPN server locations)</li>
            <li className="mb-2.5 text-lg">Other regions where we operate VPN servers</li>
          </ul>
          <p className="mb-4 text-lg">
            We ensure adequate protection through standard contractual clauses and compliance with GDPR, CCPA, and other privacy regulations.
          </p>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            9. Cookies & Tracking
          </h2>

          <p className="mb-4 text-lg">
            <strong className="text-[#1e3a8a]">Good news:</strong> Our app does not use cookies or third-party tracking. We do not sell your data to advertisers or data brokers.
          </p>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            10. Changes to This Policy
          </h2>

          <p className="mb-4 text-lg">
            We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated &quot;Last Updated&quot; date. We will notify you of significant changes via:
          </p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">Email notification</li>
            <li className="mb-2.5 text-lg">In-app notification</li>
            <li className="mb-2.5 text-lg">Update to this page</li>
          </ul>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            11. Jurisdiction & Compliance
          </h2>

          <p className="mb-4 text-lg">BlackBox VPN complies with:</p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              🇪🇺 <strong className="text-[#1e3a8a]">GDPR</strong> (General Data Protection Regulation)
            </li>
            <li className="mb-2.5 text-lg">
              🇺🇸 <strong className="text-[#1e3a8a]">CCPA</strong> (California Consumer Privacy Act)
            </li>
            <li className="mb-2.5 text-lg">
              🌍 <strong className="text-[#1e3a8a]">COPPA</strong> (Children&apos;s Online Privacy Protection Act)
            </li>
            <li className="mb-2.5 text-lg">
              📱 <strong className="text-[#1e3a8a]">Google Play Developer Policies</strong>
            </li>
          </ul>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            12. Legal Requests
          </h2>

          <p className="mb-4 text-lg">
            We may disclose limited information if required by law, but because we don&apos;t log your activity:
          </p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">We cannot provide browsing history (we don&apos;t have it)</li>
            <li className="mb-2.5 text-lg">We cannot provide connection logs (we don&apos;t keep them)</li>
            <li className="mb-2.5 text-lg">We can only provide account information (email, subscription status)</li>
          </ul>

          <div className="bg-[#f3f4f6] p-8 rounded-xl my-10 text-center">
            <h3 className="mt-0 mb-4 text-[#1e3a8a] text-xl">📧 Contact Us</h3>
            <p className="mb-4 text-lg">Questions about this Privacy Policy? We&apos;re here to help!</p>
            <p className="mb-4 text-lg">
              <strong className="text-[#1e3a8a]">Email:</strong>{" "}
              <a href="mailto:privacy@blackboxvpn.com" className="text-[#3b82f6] no-underline font-semibold text-lg hover:underline">
                privacy@blackboxvpn.com
              </a>
            </p>
            <p className="mb-4 text-lg">
              <strong className="text-[#1e3a8a]">Support:</strong>{" "}
              <a href="mailto:support@blackboxvpn.com" className="text-[#3b82f6] no-underline font-semibold text-lg hover:underline">
                support@blackboxvpn.com
              </a>
            </p>
            <p className="mt-5 mb-0 text-lg">
              <strong className="text-[#1e3a8a]">OpenLabs Technologies</strong>
              <br />
              Nairobi, Kenya
            </p>
          </div>

          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            13. Transparency Report
          </h2>

          <p className="mb-4 text-lg">We believe in transparency. Here&apos;s what we can tell you:</p>
          <ul className="ml-6 mb-5 list-disc">
            <li className="mb-2.5 text-lg">
              📊 <strong className="text-[#1e3a8a]">Legal Requests Received:</strong> We will publish an annual transparency report
            </li>
            <li className="mb-2.5 text-lg">
              🔍 <strong className="text-[#1e3a8a]">Data Breaches:</strong> None to date (we&apos;ll notify you immediately if this changes)
            </li>
            <li className="mb-2.5 text-lg">
              🚫 <strong className="text-[#1e3a8a]">Data Sold to Third Parties:</strong> Never. This is against our core values.
            </li>
          </ul>

          <div className="bg-[#ecfdf5] border-l-4 border-[#10b981] p-5 my-6 rounded">
            <strong className="text-[#065f46] text-lg">💡 Remember:</strong>
            <p className="mb-4 text-lg">
              The best VPN is one that doesn&apos;t log your activity. We built BlackBox VPN with your privacy as the #1 priority. If we don&apos;t have your data, we can&apos;t lose it, sell it, or be forced to hand it over.
            </p>
          </div>

          {/* Delete Data Section */}
          <h2 className="text-[#1e3a8a] text-3xl mt-10 mb-5 pb-2.5 border-b-[3px] border-[#3b82f6]">
            14. Delete Your Data
          </h2>

          <p className="mb-4 text-lg">
            As part of our commitment to your privacy rights, you can delete all your data at any time. This section allows you to permanently remove your account and all associated data from our systems.
          </p>

          <div className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-2 border-blue-200 dark:border-blue-700 rounded-xl p-8 my-8">
            {!user ? (
              <div className="space-y-6">
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    🗑️ Delete My Data
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    Sign in to permanently delete your BlackBox VPN account and data
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 border border-blue-200 dark:border-blue-700 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Before You Delete
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    Deleting your data will permanently remove:
                  </p>
                  <ul className="space-y-2 text-gray-700 dark:text-gray-300">
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      Your account information (email, name)
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      Subscription preferences and settings
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-500 mr-2">•</span>
                      All associated data from our servers
                    </li>
                  </ul>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-4 italic">
                    Note: Active subscriptions through Google Play must be cancelled separately in your Google Play account.
                  </p>
                </div>

                <button
                  onClick={handleSignIn}
                  disabled={loading}
                  className="w-full bg-white border-2 border-gray-300 text-gray-700 font-semibold py-4 px-6 rounded-lg hover:bg-gray-50 hover:border-blue-400 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-sm"
                >
                  {loading ? (
                    'Signing in...'
                  ) : (
                    <>
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                      Sign in with Google to Delete Data
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-lg p-4">
                  <p className="text-gray-700 dark:text-gray-300">
                    Signed in as: <strong className="text-gray-900 dark:text-white">{user.email}</strong>
                  </p>
                </div>

                <div className="bg-red-50 dark:bg-red-900/30 border-2 border-red-300 dark:border-red-700 rounded-lg p-6">
                  <h4 className="text-xl font-semibold text-red-900 dark:text-red-300 mb-3">
                    ⚠️ Warning: Permanent Deletion
                  </h4>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    This action will permanently delete all your data from BlackBox VPN. This cannot be undone.
                  </p>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={handleDeleteData}
                    disabled={loading}
                    className="flex-1 bg-red-600 text-white font-semibold py-4 px-6 rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50 shadow-md"
                  >
                    {loading ? 'Deleting...' : 'Delete My Data Permanently'}
                  </button>

                  <button
                    onClick={handleSignOut}
                    disabled={loading}
                    className="px-6 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            {message && (
              <div className="mt-6 bg-green-100 border-2 border-green-400 text-green-800 px-6 py-4 rounded-lg font-medium">
                {message}
              </div>
            )}

            {error && (
              <div className="mt-6 bg-red-100 border-2 border-red-400 text-red-800 px-6 py-4 rounded-lg font-medium">
                {error}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-[#1f2937] text-white py-8 px-10 text-center">
          <p className="opacity-80 mb-4 text-lg">&copy; 2025 OpenLabs Technologies. All rights reserved.</p>
          <p className="opacity-80 mb-4 text-lg">BlackBox VPN - Secure, Private, Unlimited</p>
        </footer>
      </div>
    </div>
  );
}
