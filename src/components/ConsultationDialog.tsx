import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { BRAND_INFO, ENGAGEMENT_TIERS } from '../data/apexContent';

interface ConsultationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTopic?: string;
  defaultTier?: 'silver' | 'gold' | 'platinum' | null;
}

export function ConsultationDialog({
  open,
  onOpenChange,
  defaultTopic = '',
  defaultTier = null,
}: ConsultationDialogProps) {
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [selectedService, setSelectedService] = useState('Enterprise Solutions');
  const [selectedTier, setSelectedTier] = useState<string>('Custom Advisory');
  const [notes, setNotes] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setSubmittedRef(null);
      setErrorMsg('');
      if (defaultTier) {
        const tierObj = ENGAGEMENT_TIERS.find((t) => t.id === defaultTier);
        setSelectedTier(tierObj ? `${tierObj.name} — ${tierObj.subtitle}` : 'Custom Advisory');
        setSelectedService(
          defaultTier === 'silver'
            ? 'Staffing Services'
            : defaultTier === 'gold'
              ? 'Testing CoE'
              : 'Enterprise Solutions'
        );
      } else {
        setSelectedTier('Custom Advisory');
      }
      if (defaultTopic) {
        setNotes(`Interested in: ${defaultTopic}`);
      }
    }
  }, [open, defaultTier, defaultTopic]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim());
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!emailValid) {
      setErrorMsg('Please provide a valid corporate email address.');
      return;
    }
    if (smsConsent && phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone number to receive SMS scheduling updates.');
      return;
    }

    setErrorMsg('');
    const refId = `APX-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
    toast.success('Consultation request submitted', {
      description: `Reference ${refId} assigned. Our consulting team will respond within 1 business day.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-white border border-slate-200 p-6">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900">
            Schedule a Free Consultation
          </DialogTitle>
          <DialogDescription className="text-sm text-slate-600">
            Connect with {BRAND_INFO.name} engineering and talent leads across India (Noida / Delhi) and North America (New Jersey).
          </DialogDescription>
        </DialogHeader>

        {submittedRef ? (
          <div className="mt-2 rounded-lg border border-slate-200 bg-slate-50 p-6 text-center">
            <div className="mx-auto mb-3 flex size-11 items-center justify-center rounded-full bg-blue-50 text-blue-800">
              <CheckCircle2 className="size-6" />
            </div>
            <h4 className="text-base font-semibold text-slate-900">
              Request Received · {submittedRef}
            </h4>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Thank you, {fullName}. A dedicated advisor for{' '}
              <span className="font-medium text-slate-900">{selectedService}</span> ({selectedTier}) will contact{' '}
              <span className="font-medium text-slate-900">{workEmail}</span> shortly.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="h-10 px-5"
              >
                Close Window
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-2 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="consult-name" className="block text-xs font-medium text-slate-700">
                  Full Name *
                </label>
                <Input
                  id="consult-name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Priya Sharma"
                  className="h-10 bg-white border-slate-300"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="consult-email" className="block text-xs font-medium text-slate-700">
                  Work Email *
                </label>
                <Input
                  id="consult-email"
                  type="email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-10 bg-white border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="consult-phone" className="block text-xs font-medium text-slate-700">
                  Phone Number
                </label>
                <Input
                  id="consult-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91-120-4166374"
                  className="h-10 bg-white border-slate-300"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="consult-company" className="block text-xs font-medium text-slate-700">
                  Company Name
                </label>
                <Input
                  id="consult-company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Organization"
                  className="h-10 bg-white border-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="consult-service" className="block text-xs font-medium text-slate-700">
                  Practice Area
                </label>
                <select
                  id="consult-service"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/20"
                >
                  <option value="Enterprise Solutions">Enterprise Solutions</option>
                  <option value="Staffing Services">Staffing Services</option>
                  <option value="Testing CoE">Testing CoE</option>
                  <option value="Country Enablement">Country Enablement</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="consult-tier" className="block text-xs font-medium text-slate-700">
                  Engagement Tier
                </label>
                <select
                  id="consult-tier"
                  value={selectedTier}
                  onChange={(e) => setSelectedTier(e.target.value)}
                  className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-800/20"
                >
                  <option value="Custom Advisory">Custom Advisory</option>
                  {ENGAGEMENT_TIERS.map((tier) => (
                    <option key={tier.id} value={`${tier.name} — ${tier.subtitle}`}>
                      {tier.name} — {tier.subtitle}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="consult-notes" className="block text-xs font-medium text-slate-700">
                Project Scope or Staffing Goals
              </label>
              <Textarea
                id="consult-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share timeline, required skills, or modernization objectives..."
                className="bg-white border-slate-300"
              />
            </div>

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <Checkbox
                checked={smsConsent}
                onCheckedChange={(checked) => setSmsConsent(Boolean(checked))}
                className="mt-0.5"
              />
              <span>
                Opt in to SMS scheduling reminders from {BRAND_INFO.name}. Standard messaging rates may apply; reply STOP anytime.
              </span>
            </label>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-red-600">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="h-10 px-4"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-10 bg-blue-800 px-5 text-white hover:bg-blue-900"
              >
                Submit Request
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
