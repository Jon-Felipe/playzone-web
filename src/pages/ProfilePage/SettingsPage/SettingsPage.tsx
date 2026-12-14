import { useState, type SubmitEvent } from 'react';
import { FiImage, FiSave, FiUser } from 'react-icons/fi';
import { useOutletContext } from 'react-router';
import { toast } from 'react-toastify';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { ProfileOutletContext } from '../../../components/Layouts/ProfileLayout';
import { useUpdateProfileMutation } from '../../../features/user/userApi';
import { setUser } from '../../../features/user/userSlice';
import PublisherSettings from './PublisherSettings';
import styles from './SettingsPage.module.css';

interface ProfileFormValues {
  displayName: string;
  gamerTag: string;
  bio: string;
  country: string;
  isPublic: boolean;
}

function getUpdateErrorMessage(error: unknown) {
  if (
    typeof error === 'object' &&
    error !== null &&
    'data' in error &&
    typeof error.data === 'object' &&
    error.data !== null &&
    'message' in error.data &&
    typeof error.data.message === 'string'
  ) {
    return error.data.message;
  }

  return 'Unable to update your profile. Please try again.';
}

function SettingsPage() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const { profile, isLoading: isProfileLoading } =
    useOutletContext<ProfileOutletContext>();
  const [updateProfile, { isLoading: isSaving }] = useUpdateProfileMutation();
  const [activeSection, setActiveSection] = useState<'profile' | 'publisher'>(
    'profile',
  );
  const [formChanges, setFormChanges] = useState<Partial<ProfileFormValues>>(
    {},
  );
  const formValues: ProfileFormValues = {
    displayName: formChanges.displayName ?? profile?.displayName ?? '',
    gamerTag: formChanges.gamerTag ?? currentUser?.gamerTag ?? '',
    bio: formChanges.bio ?? profile?.bio ?? '',
    country: formChanges.country ?? profile?.country ?? '',
    isPublic: formChanges.isPublic ?? profile?.isPublic ?? true,
  };

  const hasChanges = Object.keys(formChanges).length > 0;

  function updateField<Key extends keyof ProfileFormValues>(
    field: Key,
    value: ProfileFormValues[Key],
  ) {
    setFormChanges((changes) => ({ ...changes, [field]: value }));
  }

  function resetForm() {
    setFormChanges({});
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!formValues.displayName.trim()) {
      toast.error('Please enter a display name.');
      return;
    }

    if (!formValues.gamerTag.trim()) {
      toast.error('Please enter a gamer tag.');
      return;
    }

    try {
      const gamerTag = formValues.gamerTag.trim();

      await updateProfile({
        displayName: formValues.displayName.trim(),
        gamerTag,
        bio: formValues.bio.trim() || null,
        country: formValues.country.trim() || null,
        isPublic: formValues.isPublic,
        avatarUrl: profile?.avatarUrl ?? null,
        coverUrl: profile?.coverUrl ?? null,
      }).unwrap();

      if (currentUser) {
        dispatch(setUser({ ...currentUser, gamerTag }));
      }

      setFormChanges({});
      toast.success('Your profile has been updated.');
    } catch (error) {
      toast.error(getUpdateErrorMessage(error));
    }
  }

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>ACCOUNT CONTROL</span>
          <h1>Profile Settings</h1>
          <p>Manage your profile details and account preferences.</p>
        </div>
      </header>

      <div className={styles.content}>
        <aside className={styles.settingsNav} aria-label='Settings sections'>
          <button
            className={activeSection === 'profile' ? styles.active : ''}
            type='button'
            onClick={() => setActiveSection('profile')}
          >
            Profile
          </button>
          <button type='button'>Account</button>
          <button type='button'>Privacy</button>
          <button type='button'>Notifications</button>
          <button
            className={activeSection === 'publisher' ? styles.active : ''}
            type='button'
            onClick={() => setActiveSection('publisher')}
          >
            Publisher
          </button>
        </aside>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>
              {activeSection === 'profile'
                ? 'Profile Information'
                : 'Publisher Settings'}
            </h2>
            <p>
              {activeSection === 'profile'
                ? 'Update the information displayed on your profile.'
                : 'Create and manage your Playzone publishing identity.'}
            </p>
          </div>

          {activeSection === 'publisher' ? (
            <PublisherSettings />
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
            <div className={`${styles.mediaPlaceholders} ${styles.fullWidth}`}>
              <div className={styles.coverPlaceholder}>
                <FiImage aria-hidden='true' />
                <div>
                  <strong>Cover image</strong>
                  <span>Custom cover uploads are coming soon.</span>
                </div>
              </div>
              <div className={styles.avatarPlaceholder}>
                <FiUser aria-hidden='true' />
                <span>Avatar upload coming soon</span>
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor='display-name'>Display Name</label>
              <input
                id='display-name'
                name='displayName'
                type='text'
                autoComplete='name'
                maxLength={50}
                value={formValues.displayName}
                onChange={(event) =>
                  updateField('displayName', event.target.value)
                }
                placeholder='Enter your display name'
                disabled={isProfileLoading || isSaving}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor='gamer-tag'>Gamer Tag</label>
              <input
                id='gamer-tag'
                name='gamerTag'
                type='text'
                autoComplete='nickname'
                maxLength={30}
                value={formValues.gamerTag}
                onChange={(event) =>
                  updateField('gamerTag', event.target.value)
                }
                placeholder='Enter your gamer tag'
                disabled={isSaving}
                required
              />
              <span className={styles.helpText}>
                This is the unique name used on your public profile.
              </span>
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor='country'>Country</label>
              <input
                id='country'
                name='country'
                type='text'
                autoComplete='country-name'
                maxLength={80}
                value={formValues.country}
                onChange={(event) => updateField('country', event.target.value)}
                placeholder='Enter your country'
                disabled={isProfileLoading || isSaving}
              />
            </div>

            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor='bio'>Bio</label>
              <textarea
                id='bio'
                name='bio'
                rows={5}
                maxLength={300}
                value={formValues.bio}
                onChange={(event) => updateField('bio', event.target.value)}
                placeholder='Tell the Playzone community about yourself'
                disabled={isProfileLoading || isSaving}
                aria-describedby='bio-help'
              />
              <span className={styles.helpText} id='bio-help'>
                {formValues.bio.length}/300 characters
              </span>
            </div>

            <label className={`${styles.visibility} ${styles.fullWidth}`}>
              <span>
                <strong>Public profile</strong>
                <span className={styles.helpText}>
                  Allow other Playzone users to view your profile.
                </span>
              </span>
              <input
                className={styles.visibilityToggle}
                name='isPublic'
                type='checkbox'
                checked={formValues.isPublic}
                onChange={(event) =>
                  updateField('isPublic', event.target.checked)
                }
                disabled={isProfileLoading || isSaving}
              />
            </label>

            <div className={styles.actions}>
              <button
                className={styles.resetButton}
                type='button'
                onClick={resetForm}
                disabled={!hasChanges || isSaving}
              >
                Reset
              </button>
              <button
                className={styles.saveButton}
                type='submit'
                disabled={
                  isProfileLoading || isSaving || !profile || !hasChanges
                }
              >
                <FiSave aria-hidden='true' />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default SettingsPage;
