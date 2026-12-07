import { useState, type SubmitEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import styles from './RegisterPage.module.css';
import {
  FiZap,
  FiShield,
  FiActivity,
  FiCheckCircle,
  FiCloud,
  FiAtSign,
  FiLock,
  FiArrowRight,
  FiUser,
} from 'react-icons/fi';
import {
  FaSteam,
  FaDiscord,
  FaGoogle,
  FaApple,
  FaFingerprint,
} from 'react-icons/fa';
import { useAppDispatch } from '../../app/hooks';
import { useRegisterMutation } from '../../features/auth/authApi';
import { setUser } from '../../features/user/userSlice';

function getRegisterErrorMessage(error: unknown) {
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

  return 'Unable to create your account. Please try again.';
}

function RegisterPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [register, { isLoading }] = useRegisterMutation();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [gamerTag, setGamerTag] = useState('');
  const [password, setPassword] = useState('');

  async function handleRegister(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!firstName || !lastName || !email || !gamerTag || !password) {
      toast.error('Please complete all account fields.');
      return;
    }

    try {
      const response = await register({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        gamerTag: gamerTag.trim(),
        email: email.trim(),
        password,
      }).unwrap();

      localStorage.setItem('playzone-access-token', response.accessToken);
      dispatch(setUser(response.user));
      toast.success('Your PLAYZONE account has been created!');
      navigate('/', { replace: true });
    } catch (error) {
      toast.error(getRegisterErrorMessage(error));
    }
  }

  return (
    <div className={styles.page}>
      {/* LEFT PANEL */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.eyebrow}>
            <FiZap />
            <span>ZERO-WAIT DIRECT PLAY • CLOUD ARCADE</span>
          </div>

          <h1>
            Enter the Next
            <br />
            <span>Evolution of Gaming</span>
          </h1>

          <p className={styles.description}>
            Instant zero-latency ray tracing, unified social cross-save, and
            zero installation friction. Your console is now everywhere.
          </p>

          <div className={styles.features}>
            <div className={styles.featurePurple}>
              <FiShield />
              Tier-1 Battlepass Unlocked
            </div>

            <div className={styles.featureBlue}>
              <FiActivity />
              4K 144FPS Cloud Pipeline
            </div>

            <div className={styles.featureGreen}>
              <FiActivity />
              Steam Cross-Link Sync
            </div>
          </div>

          {/* PLAYER CARD */}
          <div className={styles.playerCard}>
            <div className={styles.playerTop}>
              <div className={styles.avatar}>
                <img
                  src='https://api.dicebear.com/9.x/bottts-neutral/svg?seed=Vortex'
                  alt='Player avatar'
                />
                <span className={styles.onlineDot} />
              </div>

              <div className={styles.playerInfo}>
                <h3>
                  VortexOperative <FiCheckCircle />
                </h3>
                <span>PZ-NODE // 99.98% LATENCY SLA</span>
              </div>

              <div className={styles.ping}>
                <FiCloud />
                11ms ping
              </div>
            </div>

            <div className={styles.playerDivider} />

            <div className={styles.playerBottom}>
              <p>
                "PLAYZONE replaced my local 4090 rig. Stream begins
                instantaneously."
              </p>
              <span className={styles.tested}>PRO PLAYER TESTED</span>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className={styles.stats}>
          <div>
            <span className={styles.statLabel}>
              <i className={styles.greenDot} />
              ONLINE RIG MESH
            </span>
            <h2>1.4M+</h2>
            <p>Active Operators</p>
          </div>

          <div>
            <span className={styles.statLabel}>
              <i className={styles.blueDot} />
              EDGE LATENCY
            </span>
            <h2>12ms</h2>
            <p>Sub-frame sync</p>
          </div>

          <div>
            <span className={styles.statLabel}>
              <i className={styles.purpleDot} />
              CLOUD TITLES
            </span>
            <h2>400+</h2>
            <p>Zero download</p>
          </div>
        </div>
      </section>

      {/* RIGHT PANEL */}
      <section className={styles.formPanel}>
        <div className={styles.formHeader}>
          <div>
            <h2>Initialize Account</h2>
            <p>
              Join in 30 seconds. Instant credentials generated on submission.
            </p>
          </div>

          <div className={styles.fingerprint}>
            <FaFingerprint />
          </div>
        </div>

        {/* SOCIAL LOGIN */}
        <div className={styles.socialSection}>
          <label className={styles.sectionLabel}>
            FAST-TRACK SOCIAL CONNECT
          </label>

          <div className={styles.socialButtons}>
            <button type='button'>
              <FaSteam />
              Steam
            </button>

            <button type='button'>
              <FaDiscord />
              Discord
            </button>

            <button type='button'>
              <FaGoogle />
              Google
            </button>

            <button type='button'>
              <FaApple />
              Apple
            </button>
          </div>
        </div>

        {/* DIVIDER */}
        <div className={styles.orDivider}>
          <span />
          OR DIRECT OPERATIVE FORM
          <span />
        </div>

        {/* FORM */}
        <form className={styles.form} onSubmit={handleRegister}>
          <div className={styles.nameFields}>
            <div className={styles.field}>
              <label htmlFor='register-first-name'>First Name</label>

              <div className={styles.inputWrapper}>
                <FiUser aria-hidden='true' />
                <input
                  id='register-first-name'
                  name='firstName'
                  type='text'
                  autoComplete='given-name'
                  placeholder='Alex'
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor='register-last-name'>Last Name</label>

              <div className={styles.inputWrapper}>
                <FiUser aria-hidden='true' />
                <input
                  id='register-last-name'
                  name='lastName'
                  type='text'
                  autoComplete='family-name'
                  placeholder='Vance'
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor='register-email'>Operative Email</label>

            <div className={styles.inputWrapper}>
              <FiAtSign aria-hidden='true' />
              <input
                id='register-email'
                name='email'
                type='email'
                autoComplete='email'
                placeholder='alex.vance@apexnode.gg'
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor='register-gamer-tag'>Network GamerTag</label>

            <div className={styles.inputWrapper}>
              <span className={styles.atSymbol} aria-hidden='true'>
                @
              </span>
              <input
                id='register-gamer-tag'
                name='gamerTag'
                type='text'
                autoComplete='nickname'
                placeholder='VortexOperative'
                value={gamerTag}
                onChange={(event) => setGamerTag(event.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor='register-password'>Cyber-Vault Password</label>

            <div className={styles.inputWrapper}>
              <FiLock aria-hidden='true' />
              <input
                id='register-password'
                name='password'
                type='password'
                autoComplete='new-password'
                placeholder='Create a secure password'
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </div>

          {/* TERMS */}
          <div className={styles.terms}>
            <input
              type='checkbox'
              defaultChecked
              aria-label='Accept terms and privacy policies'
            />
            <p>
              I agree to the <a>Terms of Service</a>, <a>Privacy Charter</a>,
              and <a>Direct Cloud License.</a>
            </p>
          </div>

          {/* SUBMIT */}
          <button
            type='submit'
            className={styles.submitButton}
            disabled={isLoading}
          >
            {isLoading ? 'Creating Account...' : 'Initialize Operative Account'}
            {!isLoading && <FiArrowRight aria-hidden='true' />}
          </button>
        </form>

        {/* GUARANTEES */}
        <div className={styles.guarantees}>
          <span>
            <FiShield />
            256-bit Quantum Token
          </span>

          <i />

          <span>
            <FiShield />
            14-Day Money-Back Guarantee
          </span>
        </div>

        <div className={styles.signIn}>
          Already have a PLAYZONE ID?
          <Link to='/login'>Sign In</Link>
        </div>
      </section>
    </div>
  );
}

export default RegisterPage;
