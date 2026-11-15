import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, Mail, Phone, ArrowLeft, Lock, Eye, EyeOff, KeyRound } from 'lucide-react';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { serializeGraph } from "@/lib/schemaSerializer";

type AuthMethod = 'password' | 'otp';
type AuthStep = 'credentials' | 'otp';
type IdentifierType = 'email' | 'phone';

export default function Auth() {
  const navigate = useNavigate();
  const { sendOtp, verifyOtp, signIn, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [authMethod, setAuthMethod] = useState<AuthMethod>('password');
  const [step, setStep] = useState<AuthStep>('credentials');
  const [identifierType, setIdentifierType] = useState<IdentifierType>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const formatPhoneNumber = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('91') && cleaned.length === 12) {
      return `+${cleaned}`;
    }
    if (cleaned.length === 10) {
      return `+91${cleaned}`;
    }
    return cleaned.startsWith('+') ? phone : `+${cleaned}`;
  };

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Password Login Handler
  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please enter email and password');
      return;
    }

    if (!validateEmail(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    
    const { error } = await signIn(email, password);
    
    if (error) {
      toast.error(error.message || 'Invalid email or password');
      setLoading(false);
    } else {
      toast.success('Successfully logged in!');
      navigate('/admin');
    }
  };

  // OTP Login Handlers
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const identifier = identifierType === 'email' ? email : email;
    
    if (!identifier) {
      toast.error(`Please enter your ${identifierType === 'email' ? 'email' : 'phone number'}`);
      return;
    }

    if (identifierType === 'email' && !validateEmail(identifier)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (identifierType === 'phone') {
      const cleanedPhone = identifier.replace(/\D/g, '');
      if (cleanedPhone.length < 10) {
        toast.error('Please enter a valid phone number');
        return;
      }
    }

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
    
    const identifier = identifierType === 'email' ? email : email;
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
    setStep('credentials');
    setOtp('');
  };

  const toggleAuthMethod = () => {
    setAuthMethod(prev => prev === 'password' ? 'otp' : 'password');
    setStep('credentials');
    setOtp('');
    setPassword('');
  };

  const toggleIdentifierType = () => {
    setIdentifierType(prev => prev === 'email' ? 'phone' : 'email');
    setEmail('');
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
        <meta name="description" content="City Cabs Chennai administrator sign-in portal." />
        <meta name="robots" content="noindex, nofollow" />
        <script type="application/ld+json">
          {serializeGraph(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-background to-secondary/5 px-4 py-8">
        <Card className="w-full max-w-md relative mx-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/')}
            className="absolute left-2 top-2 sm:left-4 sm:top-4 min-h-[44px] min-w-[44px] z-10"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Home</span>
          </Button>
          <CardHeader className="text-center pt-16 sm:pt-14">
            <CardTitle className="text-2xl mt-4"><h1>City Cabs Admin</h1></CardTitle>
            <CardDescription>
              {authMethod === 'password' 
                ? 'Sign in with your credentials'
                : step === 'credentials' 
                  ? 'Sign in with OTP' 
                  : `Enter the code sent to your ${identifierType === 'email' ? 'email' : 'phone'}`}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Password Login Form */}
            {authMethod === 'password' && (
              <form onSubmit={handlePasswordLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="admin@citycabs.in"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loading}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loading}
                      className="pl-10 pr-10"
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>
                
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Signing In...
                    </>
                  ) : (
                    'Sign In'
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
                  onClick={toggleAuthMethod}
                  disabled={loading}
                >
                  <KeyRound className="mr-2 h-4 w-4" />
                  Sign in with OTP
                </Button>
              </form>
            )}

            {/* OTP Login - Step 1: Enter Identifier */}
            {authMethod === 'otp' && step === 'credentials' && (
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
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

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={toggleIdentifierType}
                    disabled={loading}
                  >
                    {identifierType === 'email' ? (
                      <>
                        <Phone className="mr-2 h-4 w-4" />
                        Use Phone
                      </>
                    ) : (
                      <>
                        <Mail className="mr-2 h-4 w-4" />
                        Use Email
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={toggleAuthMethod}
                    disabled={loading}
                  >
                    <Lock className="mr-2 h-4 w-4" />
                    Password
                  </Button>
                </div>
              </form>
            )}

            {/* OTP Login - Step 2: Enter OTP */}
            {authMethod === 'otp' && step === 'otp' && (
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
                    Sent to: <span className="font-medium text-foreground">{email}</span>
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
              Contact admin for login credentials
            </p>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
