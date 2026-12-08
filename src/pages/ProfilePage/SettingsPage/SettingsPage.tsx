import styles from './SettingsPage.module.css';

function SettingsPage() {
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
          <button className={styles.active} type='button'>
            Profile
          </button>
          <button type='button'>Account</button>
          <button type='button'>Privacy</button>
          <button type='button'>Notifications</button>
        </aside>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2>Profile Information</h2>
            <p>Update the information displayed on your profile.</p>
          </div>

          <div className={styles.placeholder}>
            Settings form coming soon.
          </div>
        </div>
      </div>
    </section>
  );
}

export default SettingsPage;
