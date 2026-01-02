import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, Mail, Phone, ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

type AuthStep = 'identifier' | 'otp';
type IdentifierType = 'email' | 'phone';

export default function Auth() {
  const navigate = useNavigate();
  const { sendOtp, verifyOtp, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<AuthStep>('identifier');
  const [identifierType, setIdentifierType] = useState<IdentifierType>('email');
  const [identifier, setIdentifier] = useState('');
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const formatPhoneNumber = (phone: string): string => {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '');
    
    // If it starts with 91 and has 12 digits, it's already formatted
    if (cleaned.startsWith('91') && cleaned.length === 12) {
      return `+${cleaned}`;
    }
    
    // If it's a 10-digit Indian number, add +91
    if (cleaned.length === 10) {
      return `+91${cleaned}`;
    }
    
    // Return with + prefix if not already there
    return cleaned.startsWith('+') ? phone : `+${cleaned}`;
  };

  const validateIdentifier = (): boolean => {
    if (identifierType === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(identifier)) {
        toast.error('Please enter a valid email address');
        return false;
      }
    } else {
      const cleanedPhone = identifier.replace(/\D/g, '');
      if (cleanedPhone.length < 10) {
        toast.error('Please enter a valid phone number');
        return false;
      }
    }
    return true;
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!identifier) {
      toast.error(`Please enter your ${identifierType === 'email' ? 'email' : 'phone number'}`);
      return;
    }

    if (!validateIdentifier()) return;

    setLoading(true);
    
    const formattedIdentifier = identifierType === 'phone' 
      ? formatPhoneNumber(identifier) 
      : identifier;

    const { error } = await sendOtp(formattedIdentifier, identifierType);
    
    if (error) {
      toast.error(error.message);
      setLoading(false);
    } else {
      toast.success(`OTP sent to your ${identifierType === 'email' ? 'email' : 'phone'}!`);
      setStep('otp');
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast.error('Please enter the 6-digit OTP');
      return;
    }

    setLoading(true);
    
    const formattedIdentifier = identifierType === 'phone' 
      ? formatPhoneNumber(identifier) 
      : identifier;

    const { error } = await verifyOtp(formattedIdentifier, otp, identifierType);
    
    if (error) {
      toast.error(error.message);
      setLoading(false);
    } else {
      toast.success('Successfully logged in!');
      navigate('/admin');
    }
  };

  const handleBack = () => {
    setStep('identifier');
    setOtp('');
  };

  const toggleIdentifierType = () => {
    setIdentifierType(prev => prev === 'email' ? 'phone' : 'email');
    setIdentifier('');
  };

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/auth#webpage",
        "url": "https://cabschennai.in/auth",
        "name": "Admin Login - City Cabs Chennai",
        "description": "Admin authentication portal for City Cabs Chennai"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/auth#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Admin Login", "item": "https://cabschennai.in/auth" }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/auth#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Admin Login - City Cabs Chennai</title>
        <meta name="robots" content="noindex, nofollow" />
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 px-4">
        <Card className="w-full max-w-md relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="absolute left-4 top-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Home
          </Button>
          <CardHeader className="text-center pt-12">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/')}
              className="absolute left-4 top-4"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back to Home
            </Button>
            <CardTitle className="text-2xl mt-4">City Cabs Admin</CardTitle>
            <CardDescription>
              {step === 'identifier' 
                ? 'Sign in with OTP' 
                : `Enter the code sent to your ${identifierType === 'email' ? 'email' : 'phone'}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 'identifier' ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="identifier">
                    {identifierType === 'email' ? 'Email Address' : 'Phone Number'}
                  </Label>
                  <div className="relative">
                    {identifierType === 'email' ? (
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    )}
                    <Input
                      id="identifier"
                      type={identifierType === 'email' ? 'email' : 'tel'}
                      placeholder={identifierType === 'email' ? 'admin@citycabs.in' : '+91 98765 43210'}
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      disabled={loading}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending OTP...
                    </>
                  ) : (
                    'Send OTP'
                  )}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">or</span>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={toggleIdentifierType}
                  disabled={loading}
                >
                  {identifierType === 'email' ? (
                    <>
                      <Phone className="mr-2 h-4 w-4" />
                      Use Phone Number
                    </>
                  ) : (
                    <>
                      <Mail className="mr-2 h-4 w-4" />
                      Use Email Address
                    </>
                  )}
                </Button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-center">
                    <InputOTP
                      maxLength={6}
                      value={otp}
                      onChange={(value) => setOtp(value)}
                      disabled={loading}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} />
                        <InputOTPSlot index={1} />
                        <InputOTPSlot index={2} />
                        <InputOTPSlot index={3} />
                        <InputOTPSlot index={4} />
                        <InputOTPSlot index={5} />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  <p className="text-sm text-center text-muted-foreground">
                    Sent to: <span className="font-medium text-foreground">{identifier}</span>
                  </p>
                </div>
                
                <Button type="submit" className="w-full" disabled={loading || otp.length !== 6}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Verify & Sign In'
                  )}
                </Button>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    className="flex-1"
                    onClick={handleBack}
                    disabled={loading}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={handleSendOtp}
                    disabled={loading}
                  >
                    Resend OTP
                  </Button>
                </div>
              </form>
            )}

            <p className="text-xs text-muted-foreground text-center mt-4">
              New accounts are created automatically on first login
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
