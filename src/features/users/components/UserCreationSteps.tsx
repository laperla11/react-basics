import type { FormEvent } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'
import type { UserFormValues } from '../schemas/userSchema'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, PencilLine } from 'lucide-react'

interface StepProps {
  onNext: () => void
}

export function ProfileStep({ onNext }: StepProps) {
  const { register, trigger, formState: { errors } } = useFormContext<UserFormValues>()

  const handleContinue = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (await trigger(['name', 'email'])) onNext()
  }

  return (
    <form className="wizard-form" onSubmit={handleContinue} noValidate>
      <section className="wizard-panel">
        <div className="wizard-panel-heading">
          <span className="wizard-step-label">Step 1 of 3</span>
          <h2>Member profile</h2>
          <p>Start with the details your team will recognize.</p>
        </div>
        <label className="field">
          <span>Full name</span>
          <input
            autoComplete="name"
            {...register('name')}
            placeholder="e.g. Alex Morgan"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'wizard-name-error' : undefined}
          />
          {errors.name && <small className="field-error" id="wizard-name-error">{errors.name.message}</small>}
        </label>
        <label className="field">
          <span>Email address</span>
          <input
            type="email"
            autoComplete="email"
            {...register('email')}
            placeholder="alex@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'wizard-email-error' : undefined}
          />
          {errors.email && <small className="field-error" id="wizard-email-error">{errors.email.message}</small>}
        </label>
      </section>
      <div className="wizard-actions">
        <Link className="button button-quiet" to="/users">Cancel</Link>
        <button className="button button-primary" type="submit">Continue to access <ArrowRight size={15} /></button>
      </div>
    </form>
  )
}

export function AccessStep({ onNext }: StepProps) {
  const { register, trigger, formState: { errors } } = useFormContext<UserFormValues>()

  const handleContinue = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (await trigger(['role'])) onNext()
  }

  return (
    <form className="wizard-form" onSubmit={handleContinue} noValidate>
      <section className="wizard-panel">
        <div className="wizard-panel-heading">
          <span className="wizard-step-label">Step 2 of 3</span>
          <h2>Workspace access</h2>
          <p>Choose the role this member will have in the workspace.</p>
        </div>
        <fieldset className="role-options">
          <legend className="field-legend">Workspace role</legend>
          {[
            { value: 'Admin', description: 'Administrator' },
            { value: 'Editor', description: 'Can edit workspace content' },
            { value: 'Viewer', description: 'Can view workspace content' },
          ].map((role) => (
            <label className="role-option" key={role.value}>
              <input type="radio" value={role.value} {...register('role')} />
              <span className="role-option-copy">
                <strong>{role.value}</strong>
                <small>{role.description}</small>
              </span>
              <span className="role-option-check"><Check size={14} /></span>
            </label>
          ))}
          {errors.role && <small className="field-error">{errors.role.message}</small>}
        </fieldset>
      </section>
      <div className="wizard-actions">
        <Link className="button button-quiet" to="/users/new/profile"><ArrowLeft size={15} /> Back</Link>
        <button className="button button-primary" type="submit">Review details <ArrowRight size={15} /></button>
      </div>
    </form>
  )
}

interface ReviewStepProps {
  busy: boolean
  error: string
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function ReviewStep({ busy, error, onSubmit }: ReviewStepProps) {
  const { control } = useFormContext<UserFormValues>()
  const values = useWatch({ control })

  return (
    <form className="wizard-form" onSubmit={onSubmit} noValidate>
      <section className="wizard-panel review-panel">
        <div className="wizard-panel-heading">
          <span className="wizard-step-label">Step 3 of 3</span>
          <h2>Review user details</h2>
          <p>Check the profile and workspace role before creating this user.</p>
        </div>
        <section className="review-section" aria-labelledby="review-profile-heading">
          <div className="review-section-heading">
            <h3 id="review-profile-heading">Member profile</h3>
            <Link to="/users/new/profile" aria-label="Edit member profile"><PencilLine size={14} /> Edit</Link>
          </div>
          <dl className="review-details">
            <div><dt>Full name</dt><dd>{values.name || 'Not provided'}</dd></div>
            <div><dt>Email address</dt><dd>{values.email || 'Not provided'}</dd></div>
          </dl>
        </section>
        <section className="review-section" aria-labelledby="review-access-heading">
          <div className="review-section-heading">
            <h3 id="review-access-heading">Workspace access</h3>
            <Link to="/users/new/access" aria-label="Edit workspace access"><PencilLine size={14} /> Edit</Link>
          </div>
          <dl className="review-details">
            <div><dt>Workspace role</dt><dd><span className={`role-pill role-${(values.role ?? 'Viewer').toLowerCase()}`}>{values.role ?? 'Viewer'}</span></dd></div>
            <div><dt>Invitation status</dt><dd><span className="review-invitation">Invited after creation</span></dd></div>
          </dl>
        </section>
        {error && <div className="form-server-error" role="alert">{error}</div>}
      </section>
      <div className="wizard-actions">
        <Link className="button button-quiet" to="/users/new/access"><ArrowLeft size={15} /> Back</Link>
        <button className="button button-primary" type="submit" disabled={busy}>
          {busy ? 'Creating user…' : 'Create user'}
          {!busy && <Check size={15} />}
        </button>
      </div>
    </form>
  )
}
