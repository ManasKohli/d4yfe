import { useState, type FormEvent } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import { testAccounts, testPassword } from '@/data/demo';
import { afterSignIn, roles } from '@/features/auth/auth';
import { useAuth } from '@/shared/auth/authContext';
import useDocumentTitle from '@/shared/hooks/useDocumentTitle';
import { Button } from '@/shared/ui/Button';
import { Field, Input } from '@/shared/ui/Field';
import Icon from '@/shared/ui/Icon';
import PageHeader from '@/shared/ui/PageHeader';

export default function LoginPage() {
  useDocumentTitle('Sign in');
  const { state, signIn, sendPasswordReset } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = params.get('next');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [pending, setPending] = useState(false);

  // Already signed in: go straight to this person's area.
  if (state.status === 'signed-in') return <Navigate to={afterSignIn(state.me.role, next)} replace/>;
  const preview = state.status === 'disabled';

  const enter = async (email: string, password: string) => {
    setPending(true);
    setError('');
    setNotice('');
    try {
      const me = await signIn(email, password);
      navigate(afterSignIn(me.role, next), { replace: true });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Sign-in failed.');
    } finally {
      setPending(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    void enter(String(data.get('email')), String(data.get('password')));
  };

  const handleReset = async () => {
    const email = (document.getElementById('email') as HTMLInputElement | null)?.value.trim() ?? '';
    setError('');
    setNotice('');
    if (!email) {
      setError('Enter your email above, then choose “Forgot password?” again.');
      return;
    }
    try {
      await sendPasswordReset(email);
      setNotice(`If ${email} has an account, a link to set a new password is on its way.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not send the link.');
    }
  };

  return (
    <div className="container-page grid gap-10 pt-16 pb-20 md:pt-20 lg:grid-cols-2 lg:gap-16">
      <PageHeader
        eyebrow="Sign in"
        title="Welcome back"
        lede="Students, mentors, and D4Y admins sign in here. Each person sees only what their role needs."
      />
      <div className="grid gap-6">
        <form className="grid gap-4 rounded-card border border-line bg-card p-6" onSubmit={handleSubmit}>
          <Field label="Email" htmlFor="email"><Input id="email" name="email" type="email" autoComplete="email" required/></Field>
          <Field label="Password" htmlFor="password"><Input id="password" name="password" type="password" autoComplete="current-password" required/></Field>
          {error && <p className="rounded-field bg-warn-soft p-3 text-sm text-warn" role="alert">{error}</p>}
          {notice && <p className="rounded-field bg-done-soft p-3 text-sm text-ink" role="status">{notice}</p>}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button type="submit" disabled={pending}>{pending ? 'Signing in…' : 'Sign in'}</Button>
            {!preview && (
              <button type="button" onClick={handleReset} className="inline-flex min-h-11 items-center text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
                Forgot password?
              </button>
            )}
          </div>
        </form>
        {preview && (
          <section aria-labelledby="preview-title">
            <h2 id="preview-title" className="mb-1 text-sm font-semibold tracking-wider text-accent uppercase">Test accounts</h2>
            <p className="mb-3 text-sm text-muted">Choose one to sign in, or type its email above. Password for all: <code className="text-ink">{testPassword}</code></p>
            <ul className="overflow-hidden rounded-card border border-line bg-card">
              {testAccounts.map(account => {
                const role = roles.find(item => item.id === account.role);
                return (
                  <li key={account.id} className="border-b border-line last:border-b-0">
                    <button type="button" disabled={pending} onClick={() => { void enter(account.email, testPassword); }} className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-3 text-left text-ink hover:bg-surface">
                      <span>
                        <strong className="block">{role?.label}</strong>
                        <span className="block text-sm">{account.email}</span>
                        <span className="text-sm text-muted">{role?.description}</span>
                      </span>
                      <Icon name="arrow" size={18}/>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
