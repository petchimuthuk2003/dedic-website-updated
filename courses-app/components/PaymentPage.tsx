'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldCheck, CheckCircle2, Zap } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

declare global {
  interface Window {
    Razorpay: any;
  }
}

const COURSE_SLUG = 'ui-ux-design';

export default function PaymentPage() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const [profile, setProfile] = useState({ fullName: '', email: '', phone: '' });
  const [paying, setPaying] = useState(false);
  const [courseTitle, setCourseTitle] = useState('UI/UX Design Master Course with AI');
  const [amountPaise, setAmountPaise] = useState(39900);

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    setProfile({
      fullName: user.fullName || '',
      email: user.email || '',
      phone: user.phone || '',
    });
  }, [user]);

  useEffect(() => {
    fetch(`/api/courses/${COURSE_SLUG}`, { credentials: 'include' })
      .then((r) => r.json())
      .then((data) => {
        if (data.course) {
          setCourseTitle(data.course.title);
          setAmountPaise(data.course.pricePaise);
        }
        if (data.enrolled) router.replace('/play/ui-ux-design');
      })
      .catch(() => {});
  }, [router]);

  useEffect(() => {
    if (window.Razorpay) return;
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="w-8 h-8 border-4 border-tech-blue/30 border-t-tech-blue rounded-full animate-spin" />
      </div>
    );
  }

  const handlePayment = async () => {
    if (!window.Razorpay) {
      alert('Payment gateway not loaded. Please refresh.');
      return;
    }
    if (!profile.fullName || !profile.email || !profile.phone) {
      alert('Please fill in your name, email and phone number.');
      return;
    }

    setPaying(true);
    try {
      const orderRes = await fetch('/api/checkout/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          courseSlug: COURSE_SLUG,
          fullName: profile.fullName,
          phone: profile.phone,
        }),
      });
      const order = await orderRes.json();
      if (!orderRes.ok) {
        if (order.alreadyEnrolled) {
          router.push('/play/ui-ux-design');
          return;
        }
        throw new Error(order.error || 'Could not create order');
      }

      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'Dedic Infotech',
        description: courseTitle,
        image: '/dedic-logo.png',
        order_id: order.orderId,
        prefill: {
          name: profile.fullName,
          email: profile.email,
          contact: profile.phone,
        },
        theme: { color: '#2563eb' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch('/api/checkout/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify(response),
          });
          const verify = await verifyRes.json();
          setPaying(false);
          if (!verifyRes.ok) {
            alert(verify.error || 'Payment verification failed. Contact support with your payment ID.');
            return;
          }
          router.push(`/play/${verify.courseSlug || COURSE_SLUG}`);
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
      });

      rzp.on('payment.failed', (response: any) => {
        setPaying(false);
        alert('Payment failed: ' + (response?.error?.description || 'Unknown error'));
      });
      rzp.open();
    } catch (e: any) {
      setPaying(false);
      alert(e.message || 'Checkout failed');
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-12 px-4 md:px-6">
      <div className="container mx-auto max-w-6xl">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-tech-blue font-semibold mb-8"
        >
          <ArrowLeft size={20} /> Back to Course
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass-panel rounded-3xl p-8 bg-white/70">
            <h1 className="text-3xl font-black text-app-slate mb-6">Checkout</h1>
            <div className="space-y-4">
              <input
                className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                placeholder="Full name"
                value={profile.fullName}
                onChange={(e) => setProfile((p) => ({ ...p, fullName: e.target.value }))}
              />
              <input
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 bg-slate-50"
                value={profile.email}
                readOnly
              />
              <input
                className="w-full rounded-2xl border border-slate-200 px-4 py-3"
                placeholder="Phone"
                value={profile.phone}
                onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>
            <button
              type="button"
              disabled={paying}
              onClick={handlePayment}
              className="mt-8 w-full py-4 rounded-2xl bg-tech-blue text-white font-black uppercase tracking-widest hover:bg-blue-700 disabled:opacity-60"
            >
              {paying ? 'Processing…' : `Pay ₹${(amountPaise / 100).toLocaleString('en-IN')}`}
            </button>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
              <ShieldCheck size={16} className="text-green-600" /> Secure Razorpay checkout
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-8 bg-white/70">
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-slate-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/uiux-course-thumbnail.webp" alt={courseTitle} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-2xl font-bold text-app-slate mb-2">{courseTitle}</h2>
            <p className="text-slate-500 mb-6">Instant access after successful payment.</p>
            <ul className="space-y-3">
              {['Lifetime course access', 'Certificate of completion', 'Capstone projects', 'Mentorship support'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3 text-app-slate font-medium">
                    <CheckCircle2 size={18} className="text-tech-blue" /> {item}
                  </li>
                )
              )}
            </ul>
            <div className="mt-6 flex items-center gap-2 text-sm text-blue-700 font-medium">
              <Zap size={16} /> Unlocks immediately after payment
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
