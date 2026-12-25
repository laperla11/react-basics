import { useEffect, useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check, ChevronRight } from 'lucide-react'
import { UserPageLayout } from './UserPageLayout'
import { useCreateUser } from '../hooks/useUsers'
import { userAccessSchema, userProfileSchema, userSchema, type UserFormValues } from '../schemas/userSchema'
import { clearUserDraft, emptyUserFormValues, readUserDraft, saveUserDraft } from '../services/userDraft'
import { AccessStep, ProfileStep, ReviewStep } from './UserCreationSteps'

const profilePath = '/users/new/profile'
const accessPath = '/users/new/access'
const reviewPath = '/users/new/review'

export function UserCreationWizard() {
  const navigate = useNavigate()
  const location = useLocation()
  const createUser = useCreateUser()
  const [initialDraft] = useState(readUserDraft)
  const [draftError, setDraftError] = useState(initialDraft.error ?? '')
  const [submitError, setSubmitError] = useState('')
  const methods = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: initialDraft.values ?? emptyUserFormValues,
    mode: 'onTouched',
  })
  const { control, getValues, handleSubmit, trigger } = methods
  const watchedValues = useWatch({ control })
  const draftSignature = JSON.stringify(watchedValues)
  const stepIndex = location.pathname.endsWith('/access') ? 1 : location.pathname.endsWith('/review') ? 2 : 0

  useEffect(() => {
    try {
      saveUserDraft(getValues())
      setDraftError('')
    } catch {
      setDraftError('This browser could not save your draft. Keep this page open until you submit.')
    }
  }, [draftSignature, getValues])

  useEffect(() => {
    setSubmitError('')
  }, [draftSignature])

  useEffect(() => {
    const profileValid = userProfileSchema.safeParse(getValues()).success
    const accessValid = userAccessSchema.safeParse(getValues()).success
    if ((location.pathname.endsWith('/access') || location.pathname.endsWith('/review')) && !profileValid) {
      navigate(profilePath, { replace: true })
    } else if (location.pathname.endsWith('/review') && !accessValid) {
      navigate(accessPath, { replace: true })
    }
  }, [getValues, location.pathname, navigate])

  const onCreate = handleSubmit(async (values) => {
    setSubmitError('')
    let draftCleanupFailed = false
    try {
      await createUser.mutateAsync(values)
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong while creating this user.')
      return
    }

    try {
      clearUserDraft()
      setDraftError('')
    } catch {
      draftCleanupFailed = true
    }

    navigate('/users', {
      replace: true,
      state: { userCreated: true, draftCleanupFailed },
    })
  })

  const continueToAccess = async () => {
    if (await trigger(['name', 'email'])) navigate(accessPath)
  }

  const continueToReview = async () => {
    if (await trigger(['role'])) navigate(reviewPath)
  }

  const activeStep = [
    { title: 'Profile', path: profilePath },
    { title: 'Access', path: accessPath },
    { title: 'Review', path: reviewPath },
  ][stepIndex]

  return (
    <UserPageLayout>
      <div className="page-content user-wizard">
        <div className="wizard-heading">
          <Link className="wizard-back-link" to="/users"><ArrowLeft size={15} /> Back to users</Link>
          <h1>Add a user</h1>
          <p>Set up a workspace member, then review their details before creating the account.</p>
        </div>

        <ol className="wizard-progress" aria-label="User creation steps">
          {[
            { title: 'Profile', path: profilePath },
            { title: 'Access', path: accessPath },
            { title: 'Review', path: reviewPath },
          ].map((step, index) => (
            <li
              key={step.path}
              className={index === stepIndex ? 'wizard-progress-item current' : index < stepIndex ? 'wizard-progress-item complete' : 'wizard-progress-item'}
              aria-current={index === stepIndex ? 'step' : undefined}
            >
              <span className="wizard-progress-number">{index < stepIndex ? <Check size={14} /> : index + 1}</span>
              <span>{step.title}</span>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">Step {stepIndex + 1} of 3: {activeStep.title}</p>

        {draftError && <p className="wizard-notice" role="status">{draftError}</p>}

        <FormProvider {...methods}>
          <Routes>
            <Route index element={<Navigate to="profile" replace />} />
            <Route path="profile" element={<ProfileStep onNext={continueToAccess} />} />
            <Route path="access" element={<AccessStep onNext={continueToReview} />} />
            <Route
              path="review"
              element={<ReviewStep busy={createUser.isPending} error={submitError} onSubmit={onCreate} />}
            />
            <Route path="*" element={<Navigate to="profile" replace />} />
          </Routes>
        </FormProvider>

        <div className="wizard-footer"><Link to="/users"><ChevronRight size={14} /> Exit setup</Link></div>
      </div>
    </UserPageLayout>
  )
}
