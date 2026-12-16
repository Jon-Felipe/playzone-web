import { useMemo, useState, type SubmitEvent } from 'react';
import {
  FiArrowLeft,
  FiCheck,
  FiPlus,
  FiSave,
  FiTrash2,
} from 'react-icons/fi';
import { Link, Navigate, useNavigate } from 'react-router';
import { toast } from 'react-toastify';

import { useAppSelector } from '../../../app/hooks';
import {
  useCreateGameMutation,
  useGetGenresQuery,
  useGetLanguagesQuery,
  useGetTagsQuery,
} from '../../../features/games/gamesApi';
import type {
  CreateGameInput,
  GameEditionInput,
  GameLanguageInput,
  GameStatus,
  GameSystemRequirementInput,
  RequirementLevel,
} from '../../../features/games/gamesTypes';
import styles from './CreateGamePage.module.css';

interface GameFormValues {
  title: string;
  slug: string;
  subtitle: string;
  description: string;
  developer: string;
  releaseDate: string;
  enhancedYear: string;
  coverImage: string;
  status: GameStatus;
  genreIds: string[];
  tagIds: string[];
}

interface EditionFormValues
  extends Omit<GameEditionInput, 'price' | 'originalPrice' | 'includedContent'> {
  price: string;
  originalPrice: string;
  includedContent: string;
}

interface FeatureFormValues {
  title: string;
  description: string;
  icon: string;
  color: string;
}

const requirementLevels: RequirementLevel[] = [
  'minimum',
  'recommended',
  'ray-tracing-ultra',
];

const requirementLabels: Record<RequirementLevel, string> = {
  minimum: 'Minimum',
  recommended: 'Recommended',
  'ray-tracing-ultra': 'Ray tracing / Ultra',
};

const currentYear = new Date().getFullYear();

const initialValues: GameFormValues = {
  title: '',
  slug: '',
  subtitle: '',
  description: '',
  developer: '',
  releaseDate: '',
  enhancedYear: '',
  coverImage: '',
  status: 'draft',
  genreIds: [],
  tagIds: [],
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function createEdition(): EditionFormValues {
  return {
    slug: 'standard',
    name: 'Standard Edition',
    description: '',
    price: '',
    originalPrice: '',
    currency: 'USD',
    includedContent: '',
    isActive: true,
  };
}

function createRequirement(): GameSystemRequirementInput {
  return {
    level: 'minimum',
    operatingSystem: '',
    processor: '',
    memory: '',
    graphics: '',
    storage: '',
    directX: '',
  };
}

function getCreateErrorMessage(error: unknown) {
  if (typeof error === 'object' && error !== null && 'data' in error) {
    const data = error.data;

    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      typeof data.message === 'string'
    ) {
      return data.message;
    }

    if (
      typeof data === 'object' &&
      data !== null &&
      'message' in data &&
      Array.isArray(data.message)
    ) {
      return data.message.filter((item) => typeof item === 'string').join(' ');
    }
  }

  return 'Unable to create the game. Check the form and try again.';
}

function CreateGamePage() {
  const navigate = useNavigate();
  const currentUser = useAppSelector((state) => state.user.currentUser);
  const isPublisher =
    currentUser?.role === 'publisher' || Boolean(currentUser?.publisherId);
  const [createGame, { isLoading: isCreating }] = useCreateGameMutation();
  const { data: genres = [], isLoading: isGenresLoading } = useGetGenresQuery(
    undefined,
    { skip: !isPublisher },
  );
  const { data: tags = [], isLoading: isTagsLoading } = useGetTagsQuery(
    undefined,
    { skip: !isPublisher },
  );
  const { data: languages = [], isLoading: isLanguagesLoading } =
    useGetLanguagesQuery(undefined, { skip: !isPublisher });

  const [values, setValues] = useState(initialValues);
  const [editions, setEditions] = useState<EditionFormValues[]>([
    createEdition(),
  ]);
  const [features, setFeatures] = useState<FeatureFormValues[]>([]);
  const [gameLanguages, setGameLanguages] = useState<GameLanguageInput[]>([]);
  const [requirements, setRequirements] = useState<
    GameSystemRequirementInput[]
  >([]);
  const [contentRating, setContentRating] = useState({
    enabled: false,
    organization: 'ESRB' as 'ESRB' | 'PEGI',
    rating: '',
    minimumAge: '0',
    descriptors: '',
    description: '',
  });
  const [tagSearch, setTagSearch] = useState('');
  const [expandedSections, setExpandedSections] = useState({
    discovery: true,
    editions: true,
    features: false,
    languages: true,
    requirements: false,
    rating: false,
  });

  const filteredTags = useMemo(() => {
    const query = tagSearch.trim().toLowerCase();
    return query
      ? tags.filter(
          (tag) =>
            tag.name.toLowerCase().includes(query) ||
            tag.slug.toLowerCase().includes(query),
        )
      : tags;
  }, [tagSearch, tags]);

  if (!isPublisher) {
    return <Navigate to='/profile' replace />;
  }

  function updateField<Key extends keyof GameFormValues>(
    field: Key,
    value: GameFormValues[Key],
  ) {
    setValues((current) => {
      const next = { ...current, [field]: value };
      if (field === 'title') {
        next.slug = slugify(String(value));
      }
      return next;
    });
  }

  function toggleId(field: 'genreIds' | 'tagIds', id: string) {
    setValues((current) => {
      const selected = current[field];
      return {
        ...current,
        [field]: selected.includes(id)
          ? selected.filter((item) => item !== id)
          : [...selected, id],
      };
    });
  }

  function updateEdition(
    index: number,
    field: keyof EditionFormValues,
    value: string | boolean,
  ) {
    setEditions((current) =>
      current.map((edition, itemIndex) =>
        itemIndex === index ? { ...edition, [field]: value } : edition,
      ),
    );
  }

  function toggleSection(section: keyof typeof expandedSections) {
    setExpandedSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  }

  function toggleLanguage(code: string) {
    setGameLanguages((current) =>
      current.some((language) => language.languageCode === code)
        ? current.filter((language) => language.languageCode !== code)
        : [
            ...current,
            {
              languageCode: code,
              audio: true,
              subtitles: true,
              interface: true,
            },
          ],
    );
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const editionSlugs = editions.map((edition) => edition.slug.trim());
    if (new Set(editionSlugs).size !== editionSlugs.length) {
      toast.error('Edition slugs must be unique.');
      return;
    }

    if (
      editions.some(
        (edition) => Number(edition.price) > Number(edition.originalPrice),
      )
    ) {
      toast.error('An edition price cannot exceed its original price.');
      return;
    }

    if (
      editions.some((edition) => {
        const includedContent = edition.includedContent
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean);
        return new Set(includedContent).size !== includedContent.length;
      })
    ) {
      toast.error('Included content items cannot be repeated within an edition.');
      return;
    }

    if (
      gameLanguages.some(
        (language) =>
          !language.audio && !language.subtitles && !language.interface,
      )
    ) {
      toast.error(
        'Enable audio, subtitles, or interface support for every language.',
      );
      return;
    }

    const descriptors = contentRating.descriptors
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    if (new Set(descriptors).size !== descriptors.length) {
      toast.error('Content rating descriptors cannot be repeated.');
      return;
    }

    const input: CreateGameInput = {
      title: values.title.trim(),
      slug: values.slug.trim(),
      subtitle: values.subtitle.trim() || undefined,
      description: values.description.trim(),
      developer: values.developer.trim(),
      releaseDate: `${values.releaseDate}T00:00:00.000Z`,
      enhancedYear: values.enhancedYear
        ? Number(values.enhancedYear)
        : undefined,
      coverImage: values.coverImage.trim(),
      status: values.status,
      genreIds: values.genreIds.length ? values.genreIds : undefined,
      tagIds: values.tagIds.length ? values.tagIds : undefined,
      editions: editions.length
        ? editions.map((edition) => ({
            ...edition,
            slug: edition.slug.trim(),
            name: edition.name.trim(),
            description: edition.description.trim(),
            price: Number(edition.price),
            originalPrice: Number(edition.originalPrice),
            currency: edition.currency.trim().toUpperCase(),
            includedContent: edition.includedContent
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean),
          }))
        : undefined,
      features: features.length
        ? features.map((feature, position) => ({
            title: feature.title.trim(),
            description: feature.description.trim(),
            icon: feature.icon.trim() || undefined,
            color: feature.color || undefined,
            position,
          }))
        : undefined,
      languages: gameLanguages.length ? gameLanguages : undefined,
      contentRating: contentRating.enabled
        ? {
            organization: contentRating.organization,
            rating: contentRating.rating.trim(),
            minimumAge: Number(contentRating.minimumAge),
            descriptors,
            description: contentRating.description.trim() || undefined,
          }
        : undefined,
      systemRequirements: requirements.length
        ? requirements.map((requirement) => ({
            ...requirement,
            operatingSystem: requirement.operatingSystem.trim(),
            processor: requirement.processor.trim(),
            memory: requirement.memory.trim(),
            graphics: requirement.graphics.trim(),
            storage: requirement.storage.trim(),
            directX: requirement.directX?.trim() || undefined,
          }))
        : undefined,
    };

    try {
      const game = await createGame(input).unwrap();
      toast.success(`${game.title} was created.`);
      navigate('/profile/publisher');
    } catch (error) {
      toast.error(getCreateErrorMessage(error));
    }
  }

  const referencesLoading =
    isGenresLoading || isTagsLoading || isLanguagesLoading;

  return (
    <section className={styles.page}>
      <Link className={styles.backLink} to='/profile/publisher'>
        <FiArrowLeft aria-hidden='true' />
        Back to Publisher Studio
      </Link>

      <header className={styles.header}>
        <span className={styles.eyebrow}>PUBLISHER STUDIO</span>
        <h1>Create a game</h1>
        <p>
          Build a complete catalog entry. Save it as a draft until every detail
          is ready for the store.
        </p>
      </header>

      <form className={styles.form} onSubmit={handleSubmit}>
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.step}>01</span>
              <h2>Game details</h2>
              <p>The core information shown across the Playzone catalog.</p>
            </div>
          </div>

          <div className={styles.grid}>
            <Field label='Game title' htmlFor='game-title'>
              <input
                id='game-title'
                value={values.title}
                onChange={(event) => updateField('title', event.target.value)}
                maxLength={150}
                autoFocus
                required
              />
            </Field>
            <Field label='Slug' htmlFor='game-slug' hint='Lowercase letters, numbers, and hyphens.'>
              <input
                id='game-slug'
                value={values.slug}
                onChange={(event) =>
                  updateField('slug', slugify(event.target.value))
                }
                pattern='[a-z0-9]+(?:-[a-z0-9]+)*'
                maxLength={160}
                required
              />
            </Field>
            <Field label='Subtitle' htmlFor='game-subtitle' optional>
              <input
                id='game-subtitle'
                value={values.subtitle}
                onChange={(event) =>
                  updateField('subtitle', event.target.value)
                }
              />
            </Field>
            <Field label='Developer' htmlFor='game-developer'>
              <input
                id='game-developer'
                value={values.developer}
                onChange={(event) =>
                  updateField('developer', event.target.value)
                }
                maxLength={150}
                required
              />
            </Field>
            <Field label='Release date' htmlFor='game-release-date'>
              <input
                id='game-release-date'
                type='date'
                value={values.releaseDate}
                onChange={(event) =>
                  updateField('releaseDate', event.target.value)
                }
                required
              />
            </Field>
            <Field label='Enhanced year' htmlFor='game-enhanced-year' optional>
              <input
                id='game-enhanced-year'
                type='number'
                min={1970}
                max={currentYear + 10}
                step={1}
                value={values.enhancedYear}
                onChange={(event) =>
                  updateField('enhancedYear', event.target.value)
                }
                placeholder={String(currentYear)}
              />
            </Field>
            <Field label='Cover image URL' htmlFor='game-cover' className={styles.fullWidth}>
              <input
                id='game-cover'
                type='url'
                value={values.coverImage}
                onChange={(event) =>
                  updateField('coverImage', event.target.value)
                }
                placeholder='https://...'
                required
              />
            </Field>
            <Field label='Description' htmlFor='game-description' className={styles.fullWidth}>
              <textarea
                id='game-description'
                value={values.description}
                onChange={(event) =>
                  updateField('description', event.target.value)
                }
                rows={7}
                maxLength={5000}
                required
              />
              <span className={styles.counter}>
                {values.description.length}/5000
              </span>
            </Field>
            <Field label='Status' htmlFor='game-status'>
              <select
                id='game-status'
                value={values.status}
                onChange={(event) =>
                  updateField('status', event.target.value as GameStatus)
                }
              >
                <option value='draft'>Draft</option>
                <option value='published'>Published</option>
                <option value='archived'>Archived</option>
              </select>
              <span className={styles.helpText}>
                Draft games are not visible in the public store.
              </span>
            </Field>
          </div>
        </section>

        <CollapsibleSection
          number='02'
          title='Discovery'
          description='Select the genres and tags used to find this game.'
          isExpanded={expandedSections.discovery}
          onToggle={() => toggleSection('discovery')}
          count={values.genreIds.length + values.tagIds.length}
        >
          <div className={styles.optionGroup}>
            <div className={styles.optionHeading}>
              <strong>Genres</strong>
              <span>{values.genreIds.length}/20 selected</span>
            </div>
            <div className={styles.optionGrid}>
              {isGenresLoading ? (
                <LoadingOptions />
              ) : (
                genres.map((genre) => (
                  <OptionCheckbox
                    key={genre.id}
                    checked={values.genreIds.includes(genre.id)}
                    disabled={
                      !values.genreIds.includes(genre.id) &&
                      values.genreIds.length >= 20
                    }
                    label={genre.name}
                    onChange={() => toggleId('genreIds', genre.id)}
                  />
                ))
              )}
            </div>
          </div>
          <div className={styles.optionGroup}>
            <div className={styles.optionHeading}>
              <strong>Tags</strong>
              <span>{values.tagIds.length}/50 selected</span>
            </div>
            <input
              className={styles.searchInput}
              type='search'
              value={tagSearch}
              onChange={(event) => setTagSearch(event.target.value)}
              placeholder='Search tags...'
              aria-label='Search tags'
            />
            <div className={styles.optionGrid}>
              {isTagsLoading ? (
                <LoadingOptions />
              ) : (
                filteredTags.map((tag) => (
                  <OptionCheckbox
                    key={tag.id}
                    checked={values.tagIds.includes(tag.id)}
                    disabled={
                      !values.tagIds.includes(tag.id) &&
                      values.tagIds.length >= 50
                    }
                    label={tag.name}
                    onChange={() => toggleId('tagIds', tag.id)}
                  />
                ))
              )}
              {!isTagsLoading && filteredTags.length === 0 && (
                <span className={styles.emptyText}>No tags found.</span>
              )}
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          number='03'
          title='Editions & pricing'
          description='Define the products players can purchase.'
          isExpanded={expandedSections.editions}
          onToggle={() => toggleSection('editions')}
          count={editions.length}
        >
          {editions.map((edition, index) => (
            <div className={styles.repeatableCard} key={index}>
              <div className={styles.repeatableHeader}>
                <h3>Edition {index + 1}</h3>
                <button
                  className={styles.iconButton}
                  type='button'
                  onClick={() =>
                    setEditions((current) =>
                      current.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                  aria-label={`Remove edition ${index + 1}`}
                >
                  <FiTrash2 aria-hidden='true' />
                </button>
              </div>
              <div className={styles.grid}>
                <Field label='Edition name' htmlFor={`edition-name-${index}`}>
                  <input
                    id={`edition-name-${index}`}
                    value={edition.name}
                    onChange={(event) =>
                      updateEdition(index, 'name', event.target.value)
                    }
                    required
                  />
                </Field>
                <Field label='Edition slug' htmlFor={`edition-slug-${index}`}>
                  <input
                    id={`edition-slug-${index}`}
                    value={edition.slug}
                    onChange={(event) =>
                      updateEdition(
                        index,
                        'slug',
                        slugify(event.target.value),
                      )
                    }
                    pattern='[a-z0-9]+(?:-[a-z0-9]+)*'
                    required
                  />
                </Field>
                <Field label='Price (minor units)' htmlFor={`edition-price-${index}`}>
                  <input
                    id={`edition-price-${index}`}
                    type='number'
                    min={0}
                    step={1}
                    value={edition.price}
                    onChange={(event) =>
                      updateEdition(index, 'price', event.target.value)
                    }
                    placeholder='4999'
                    required
                  />
                </Field>
                <Field label='Original price' htmlFor={`edition-original-price-${index}`}>
                  <input
                    id={`edition-original-price-${index}`}
                    type='number'
                    min={0}
                    step={1}
                    value={edition.originalPrice}
                    onChange={(event) =>
                      updateEdition(index, 'originalPrice', event.target.value)
                    }
                    placeholder='5999'
                    required
                  />
                </Field>
                <Field label='Currency' htmlFor={`edition-currency-${index}`}>
                  <input
                    id={`edition-currency-${index}`}
                    value={edition.currency}
                    onChange={(event) =>
                      updateEdition(
                        index,
                        'currency',
                        event.target.value.toUpperCase().slice(0, 3),
                      )
                    }
                    pattern='[A-Z]{3}'
                    required
                  />
                </Field>
                <label className={styles.toggleField}>
                  <span>
                    <strong>Active edition</strong>
                    <span>Available for purchase when the game is published.</span>
                  </span>
                  <input
                    type='checkbox'
                    checked={edition.isActive}
                    onChange={(event) =>
                      updateEdition(index, 'isActive', event.target.checked)
                    }
                  />
                </label>
                <Field label='Description' htmlFor={`edition-description-${index}`} className={styles.fullWidth}>
                  <textarea
                    id={`edition-description-${index}`}
                    value={edition.description}
                    onChange={(event) =>
                      updateEdition(index, 'description', event.target.value)
                    }
                    rows={3}
                    required
                  />
                </Field>
                <Field
                  label='Included content'
                  htmlFor={`edition-content-${index}`}
                  className={styles.fullWidth}
                  hint='Separate unique items with commas.'
                >
                  <textarea
                    id={`edition-content-${index}`}
                    value={edition.includedContent}
                    onChange={(event) =>
                      updateEdition(
                        index,
                        'includedContent',
                        event.target.value,
                      )
                    }
                    rows={3}
                    placeholder='Base game, Digital soundtrack'
                  />
                </Field>
              </div>
            </div>
          ))}
          <button
            className={styles.addButton}
            type='button'
            disabled={editions.length >= 20}
            onClick={() => {
              setEditions((current) => [
                ...current,
                { ...createEdition(), slug: `edition-${current.length + 1}` },
              ]);
            }}
          >
            <FiPlus aria-hidden='true' />
            Add edition
          </button>
        </CollapsibleSection>

        <CollapsibleSection
          number='04'
          title='Features'
          description='Highlight the standout experiences in this game.'
          isExpanded={expandedSections.features}
          onToggle={() => toggleSection('features')}
          count={features.length}
        >
          {features.map((feature, index) => (
            <div className={styles.repeatableCard} key={index}>
              <div className={styles.repeatableHeader}>
                <h3>Feature {index + 1}</h3>
                <button
                  className={styles.iconButton}
                  type='button'
                  onClick={() =>
                    setFeatures((current) =>
                      current.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                  aria-label={`Remove feature ${index + 1}`}
                >
                  <FiTrash2 aria-hidden='true' />
                </button>
              </div>
              <div className={styles.grid}>
                <Field label='Title' htmlFor={`feature-title-${index}`}>
                  <input
                    id={`feature-title-${index}`}
                    value={feature.title}
                    onChange={(event) =>
                      setFeatures((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, title: event.target.value }
                            : item,
                        ),
                      )
                    }
                    required
                  />
                </Field>
                <Field label='React icon name' htmlFor={`feature-icon-${index}`} optional>
                  <input
                    id={`feature-icon-${index}`}
                    value={feature.icon}
                    onChange={(event) =>
                      setFeatures((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, icon: event.target.value }
                            : item,
                        ),
                      )
                    }
                    placeholder='FaGlobe'
                  />
                </Field>
                <Field label='Accent color' htmlFor={`feature-color-${index}`} optional>
                  <input
                    id={`feature-color-${index}`}
                    type='color'
                    value={feature.color}
                    onChange={(event) =>
                      setFeatures((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, color: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                </Field>
                <Field label='Description' htmlFor={`feature-description-${index}`} className={styles.fullWidth}>
                  <textarea
                    id={`feature-description-${index}`}
                    value={feature.description}
                    onChange={(event) =>
                      setFeatures((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index
                            ? { ...item, description: event.target.value }
                            : item,
                        ),
                      )
                    }
                    rows={3}
                    required
                  />
                </Field>
              </div>
            </div>
          ))}
          <button
            className={styles.addButton}
            type='button'
            disabled={features.length >= 50}
            onClick={() =>
              setFeatures((current) => [
                ...current,
                { title: '', description: '', icon: '', color: '#6366f1' },
              ])
            }
          >
            <FiPlus aria-hidden='true' />
            Add feature
          </button>
        </CollapsibleSection>

        <CollapsibleSection
          number='05'
          title='Languages'
          description='Select supported languages and their capabilities.'
          isExpanded={expandedSections.languages}
          onToggle={() => toggleSection('languages')}
          count={gameLanguages.length}
        >
          <div className={styles.languageList}>
            {isLanguagesLoading ? (
              <LoadingOptions />
            ) : (
              languages.map((language) => {
                const selected = gameLanguages.find(
                  (item) => item.languageCode === language.code,
                );

                return (
                  <div className={styles.languageRow} key={language.code}>
                    <label className={styles.languageName}>
                      <input
                        type='checkbox'
                        checked={Boolean(selected)}
                        onChange={() => toggleLanguage(language.code)}
                      />
                      <span>
                        <strong>{language.name}</strong>
                        <small>{language.code}</small>
                      </span>
                    </label>
                    {selected && (
                      <div className={styles.capabilities}>
                        {(['audio', 'subtitles', 'interface'] as const).map(
                          (capability) => (
                            <label key={capability}>
                              <input
                                type='checkbox'
                                checked={selected[capability]}
                                onChange={(event) =>
                                  setGameLanguages((current) =>
                                    current.map((item) =>
                                      item.languageCode === language.code
                                        ? {
                                            ...item,
                                            [capability]: event.target.checked,
                                          }
                                        : item,
                                    ),
                                  )
                                }
                              />
                              {capability}
                            </label>
                          ),
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          number='06'
          title='System requirements'
          description='Add one requirement profile for each supported level.'
          isExpanded={expandedSections.requirements}
          onToggle={() => toggleSection('requirements')}
          count={requirements.length}
        >
          {requirements.map((requirement, index) => (
            <div className={styles.repeatableCard} key={index}>
              <div className={styles.repeatableHeader}>
                <h3>Requirement {index + 1}</h3>
                <button
                  className={styles.iconButton}
                  type='button'
                  onClick={() =>
                    setRequirements((current) =>
                      current.filter((_, itemIndex) => itemIndex !== index),
                    )
                  }
                  aria-label={`Remove requirement ${index + 1}`}
                >
                  <FiTrash2 aria-hidden='true' />
                </button>
              </div>
              <div className={styles.grid}>
                <Field label='Level' htmlFor={`requirement-level-${index}`}>
                  <select
                    id={`requirement-level-${index}`}
                    value={requirement.level}
                    onChange={(event) =>
                      setRequirements((current) =>
                        current.map((item, itemIndex) =>
                          itemIndex === index
                            ? {
                                ...item,
                                level: event.target.value as RequirementLevel,
                              }
                            : item,
                        ),
                      )
                    }
                  >
                    {requirementLevels.map((level) => (
                      <option
                        key={level}
                        value={level}
                        disabled={requirements.some(
                          (item, itemIndex) =>
                            itemIndex !== index && item.level === level,
                        )}
                      >
                        {requirementLabels[level]}
                      </option>
                    ))}
                  </select>
                </Field>
                {(
                  [
                    ['operatingSystem', 'Operating system'],
                    ['processor', 'Processor'],
                    ['memory', 'Memory'],
                    ['graphics', 'Graphics'],
                    ['storage', 'Storage'],
                    ['directX', 'DirectX'],
                  ] as const
                ).map(([field, label]) => (
                  <Field
                    key={field}
                    label={label}
                    htmlFor={`requirement-${field}-${index}`}
                    optional={field === 'directX'}
                  >
                    <input
                      id={`requirement-${field}-${index}`}
                      value={requirement[field] ?? ''}
                      onChange={(event) =>
                        setRequirements((current) =>
                          current.map((item, itemIndex) =>
                            itemIndex === index
                              ? { ...item, [field]: event.target.value }
                              : item,
                          ),
                        )
                      }
                      required={field !== 'directX'}
                    />
                  </Field>
                ))}
              </div>
            </div>
          ))}
          <button
            className={styles.addButton}
            type='button'
            disabled={requirements.length >= 3}
            onClick={() => {
              const availableLevel = requirementLevels.find(
                (level) =>
                  !requirements.some((requirement) => requirement.level === level),
              );
              setRequirements((current) => [
                ...current,
                {
                  ...createRequirement(),
                  level: availableLevel ?? 'minimum',
                },
              ]);
            }}
          >
            <FiPlus aria-hidden='true' />
            Add requirement
          </button>
        </CollapsibleSection>

        <CollapsibleSection
          number='07'
          title='Content rating'
          description='Optionally provide the age rating and content descriptors.'
          isExpanded={expandedSections.rating}
          onToggle={() => toggleSection('rating')}
          count={contentRating.enabled ? 1 : 0}
        >
          <label className={styles.enableRow}>
            <input
              type='checkbox'
              checked={contentRating.enabled}
              onChange={(event) =>
                setContentRating((current) => ({
                  ...current,
                  enabled: event.target.checked,
                }))
              }
            />
            Add a content rating
          </label>
          {contentRating.enabled && (
            <div className={styles.grid}>
              <Field label='Organization' htmlFor='rating-organization'>
                <select
                  id='rating-organization'
                  value={contentRating.organization}
                  onChange={(event) =>
                    setContentRating((current) => ({
                      ...current,
                      organization: event.target.value as 'ESRB' | 'PEGI',
                    }))
                  }
                >
                  <option value='ESRB'>ESRB</option>
                  <option value='PEGI'>PEGI</option>
                </select>
              </Field>
              <Field label='Rating' htmlFor='rating-value'>
                <input
                  id='rating-value'
                  value={contentRating.rating}
                  onChange={(event) =>
                    setContentRating((current) => ({
                      ...current,
                      rating: event.target.value,
                    }))
                  }
                  placeholder={contentRating.organization === 'ESRB' ? 'M' : '16'}
                  required
                />
              </Field>
              <Field label='Minimum age' htmlFor='rating-age'>
                <input
                  id='rating-age'
                  type='number'
                  min={0}
                  max={21}
                  step={1}
                  value={contentRating.minimumAge}
                  onChange={(event) =>
                    setContentRating((current) => ({
                      ...current,
                      minimumAge: event.target.value,
                    }))
                  }
                  required
                />
              </Field>
              <Field
                label='Descriptors'
                htmlFor='rating-descriptors'
                className={styles.fullWidth}
                hint='Separate unique descriptors with commas.'
              >
                <input
                  id='rating-descriptors'
                  value={contentRating.descriptors}
                  onChange={(event) =>
                    setContentRating((current) => ({
                      ...current,
                      descriptors: event.target.value,
                    }))
                  }
                  placeholder='Violence, Strong Language'
                />
              </Field>
              <Field
                label='Rating description'
                htmlFor='rating-description'
                className={styles.fullWidth}
                optional
              >
                <textarea
                  id='rating-description'
                  value={contentRating.description}
                  onChange={(event) =>
                    setContentRating((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  rows={3}
                />
              </Field>
            </div>
          )}
        </CollapsibleSection>

        <div className={styles.submitBar}>
          <div>
            <FiCheck aria-hidden='true' />
            <span>
              {values.status === 'published'
                ? 'This game will be published to the public store.'
                : 'This game will be saved privately as a catalog entry.'}
            </span>
          </div>
          <div className={styles.submitActions}>
            <Link className={styles.cancelButton} to='/profile/publisher'>
              Cancel
            </Link>
            <button
              className={styles.submitButton}
              type='submit'
              disabled={isCreating || referencesLoading}
            >
              <FiSave aria-hidden='true' />
              {isCreating ? 'Creating...' : 'Create game'}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}

interface FieldProps {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
  className?: string;
  hint?: string;
  optional?: boolean;
}

function Field({
  label,
  htmlFor,
  children,
  className = '',
  hint,
  optional = false,
}: FieldProps) {
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={htmlFor}>
        {label}
        {optional && <span className={styles.optional}>Optional</span>}
      </label>
      {children}
      {hint && <span className={styles.helpText}>{hint}</span>}
    </div>
  );
}

interface CollapsibleSectionProps {
  number: string;
  title: string;
  description: string;
  isExpanded: boolean;
  onToggle: () => void;
  count: number;
  children: React.ReactNode;
}

function CollapsibleSection({
  number,
  title,
  description,
  isExpanded,
  onToggle,
  count,
  children,
}: CollapsibleSectionProps) {
  return (
    <section className={`${styles.section} ${styles.collapsibleSection}`}>
      <button
        className={styles.sectionToggle}
        type='button'
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        <div>
          <span className={styles.step}>{number}</span>
          <span>
            <strong>{title}</strong>
            <small>{description}</small>
          </span>
        </div>
        <span className={styles.sectionMeta}>
          {count > 0 && <span className={styles.count}>{count}</span>}
          <span aria-hidden='true'>{isExpanded ? '−' : '+'}</span>
        </span>
      </button>
      {isExpanded && <div className={styles.sectionBody}>{children}</div>}
    </section>
  );
}

function OptionCheckbox({
  checked,
  disabled,
  label,
  onChange,
}: {
  checked: boolean;
  disabled: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <label className={`${styles.option} ${checked ? styles.selected : ''}`}>
      <input
        type='checkbox'
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <span>{label}</span>
      {checked && <FiCheck aria-hidden='true' />}
    </label>
  );
}

function LoadingOptions() {
  return <span className={styles.emptyText}>Loading options...</span>;
}

export default CreateGamePage;
