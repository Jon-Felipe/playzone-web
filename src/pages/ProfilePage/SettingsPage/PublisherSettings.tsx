import { useState, type SubmitEvent } from 'react';
import { FiCheckCircle, FiGlobe, FiSave } from 'react-icons/fi';
import { toast } from 'react-toastify';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { useCreatePublisherMutation } from '../../../features/publisher/publisherApi';
import { setUser } from '../../../features/user/userSlice';
import styles from './SettingsPage.module.css';

interface PublisherFormValues {
  name: string;
  slug: string;
  description: string;
  image: string;
  location: string;
  tags: string;
  accentColor: string;
  foundedYear: string;
  website: string;
}

const initialValues: PublisherFormValues = {
  name: '',
  slug: '',
  description: '',
  image: '',
  location: '',
  tags: '',
  accentColor: '#7c3aed',
  foundedYear: '',
  website: '',
};

const currentYear = new Date().getFullYear();

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function getCreateErrorMessage(error: unknown) {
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

  return 'Unable to create your publisher profile. Please try again.';
}

function PublisherSettings() {
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const [createPublisher, { isLoading }] = useCreatePublisherMutation();
  const [values, setValues] = useState(initialValues);
  const [showForm, setShowForm] = useState(false);
  const isPublisher =
    currentUser?.role === 'publisher' || Boolean(currentUser?.publisherId);

  function updateField<Key extends keyof PublisherFormValues>(
    field: Key,
    value: PublisherFormValues[Key],
  ) {
    setValues((current) => {
      const next = { ...current, [field]: value };

      if (field === 'name') {
        next.slug = slugify(String(value));
      }

      return next;
    });
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const response = await createPublisher({
        name: values.name.trim(),
        slug: values.slug.trim(),
        description: values.description.trim(),
        image: values.image.trim(),
        location: values.location.trim(),
        tags: values.tags
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        accentColor: values.accentColor,
        foundedYear: values.foundedYear
          ? Number(values.foundedYear)
          : undefined,
        website: values.website.trim() || undefined,
      }).unwrap();

      dispatch(setUser(response.user));
      toast.success('Your publisher profile is ready.');
      setValues(initialValues);
      setShowForm(false);
    } catch (error) {
      toast.error(getCreateErrorMessage(error));
    }
  }

  if (isPublisher) {
    return (
      <div className={styles.publisherSuccess}>
        <FiCheckCircle aria-hidden='true' />
        <h3>Publisher account active</h3>
        <p>
          Your account can now publish and manage games through Playzone.
        </p>
      </div>
    );
  }

  if (!showForm) {
    return (
      <div className={styles.publisherUpgrade}>
        <div className={styles.publisherIcon}>
          <FiGlobe aria-hidden='true' />
        </div>
        <div>
          <span className={styles.eyebrow}>PUBLISH WITH PLAYZONE</span>
          <h3>Turn your ideas into playable experiences</h3>
          <p>
            Create a publisher identity to submit and manage games while
            keeping your player profile.
          </p>
          <ul>
            <li>Create a public publisher profile</li>
            <li>Manage your game catalog</li>
            <li>Publish updates for your community</li>
          </ul>
        </div>
        <button
          className={styles.saveButton}
          type='button'
          onClick={() => setShowForm(true)}
        >
          Become a publisher
        </button>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.publisherNotice}>
        Your account will be upgraded to publisher access when this form is
        submitted. Your existing player profile will remain available.
      </div>

      <div className={styles.field}>
        <label htmlFor='publisher-name'>Publisher Name</label>
        <input
          id='publisher-name'
          name='name'
          value={values.name}
          onChange={(event) => updateField('name', event.target.value)}
          maxLength={80}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor='publisher-slug'>Slug</label>
        <input
          id='publisher-slug'
          name='slug'
          value={values.slug}
          onChange={(event) => updateField('slug', slugify(event.target.value))}
          pattern='[a-z0-9]+(?:-[a-z0-9]+)*'
          required
        />
      </div>

      <div className={`${styles.field} ${styles.fullWidth}`}>
        <label htmlFor='publisher-description'>Description</label>
        <textarea
          id='publisher-description'
          name='description'
          rows={5}
          value={values.description}
          onChange={(event) => updateField('description', event.target.value)}
          maxLength={500}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor='publisher-image'>Image URL</label>
        <input
          id='publisher-image'
          name='image'
          type='url'
          value={values.image}
          onChange={(event) => updateField('image', event.target.value)}
          placeholder='https://...'
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor='publisher-location'>Location</label>
        <input
          id='publisher-location'
          name='location'
          value={values.location}
          onChange={(event) => updateField('location', event.target.value)}
          maxLength={100}
          required
        />
      </div>

      <div className={`${styles.field} ${styles.fullWidth}`}>
        <label htmlFor='publisher-tags'>Tags</label>
        <input
          id='publisher-tags'
          name='tags'
          value={values.tags}
          onChange={(event) => updateField('tags', event.target.value)}
          placeholder='Indie, RPG, Multiplayer'
          required
        />
        <span className={styles.helpText}>Separate tags with commas.</span>
      </div>

      <div className={styles.field}>
        <label htmlFor='publisher-accent-color'>Accent Color</label>
        <input
          id='publisher-accent-color'
          name='accentColor'
          type='color'
          value={values.accentColor}
          onChange={(event) => updateField('accentColor', event.target.value)}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor='publisher-founded-year'>Founded Year</label>
        <input
          id='publisher-founded-year'
          name='foundedYear'
          type='number'
          min={1900}
          max={currentYear}
          value={values.foundedYear}
          onChange={(event) => updateField('foundedYear', event.target.value)}
        />
      </div>

      <div className={`${styles.field} ${styles.fullWidth}`}>
        <label htmlFor='publisher-website'>Website</label>
        <input
          id='publisher-website'
          name='website'
          type='url'
          value={values.website}
          onChange={(event) => updateField('website', event.target.value)}
          placeholder='https://...'
        />
      </div>

      <div className={styles.actions}>
        <button
          className={styles.resetButton}
          type='button'
          onClick={() => setShowForm(false)}
          disabled={isLoading}
        >
          Back
        </button>
        <button className={styles.saveButton} type='submit' disabled={isLoading}>
          <FiSave aria-hidden='true' />
          {isLoading ? 'Creating...' : 'Create Publisher Profile'}
        </button>
      </div>
    </form>
  );
}

export default PublisherSettings;
