import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import {
  FiBell,
  FiBox,
  FiChevronDown,
  FiSearch,
  FiShoppingBag,
} from 'react-icons/fi';

// extras
import styles from './Header.module.css';
import { useAppSelector } from '../../app/hooks';
import { selectCartCount } from '../../features/cart/cartSelectors';

function getNavLinkClassName({ isActive }: { isActive: boolean }) {
  return `${styles.navLink} ${isActive ? styles.active : ''}`;
}

function Header() {
  const user = useAppSelector((state) => state.user);
  const displayName =
    user.currentUser?.gamerTag ||
    user.currentUser?.profile?.displayName ||
    [user.currentUser?.firstName, user.currentUser?.lastName]
      .filter(Boolean)
      .join(' ') ||
    'Player';
  const cartItemCount = useAppSelector(selectCartCount);
  const { pathname } = useLocation();
  const [isStoreMenuOpen, setIsStoreMenuOpen] = useState(false);
  const storeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isStoreMenuOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (!storeMenuRef.current?.contains(event.target as Node)) {
        setIsStoreMenuOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsStoreMenuOpen(false);
        storeMenuRef.current?.querySelector('button')?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isStoreMenuOpen]);

  function getStoreLinkClassName() {
    const storePaths = ['/store', '/games'];
    const isStoreActive = storePaths.some(
      (path) => pathname === path || pathname.startsWith(`${path}/`),
    );

    return `${styles.navLink} ${styles.storeTrigger} ${
      isStoreActive ? styles.active : ''
    }`;
  }

  return (
    <header className={styles.header}>
      {/* Brand */}
      <Link to='/' className={styles.brand}>
        <FiBox className={styles.brandIcon} aria-hidden='true' />
        <span className={styles.brandName}>PLAYZONE</span>
      </Link>

      {/* Navigation */}
      <nav className={styles.nav}>
        <NavLink to='/' end className={getNavLinkClassName}>
          Discover
        </NavLink>
        <div className={styles.storeMenu} ref={storeMenuRef}>
          <button
            type='button'
            className={getStoreLinkClassName()}
            aria-expanded={isStoreMenuOpen}
            aria-controls='store-menu'
            onClick={() => setIsStoreMenuOpen((isOpen) => !isOpen)}
          >
            Store
            <FiChevronDown
              className={`${styles.storeChevron} ${
                isStoreMenuOpen ? styles.storeChevronOpen : ''
              }`}
              aria-hidden='true'
            />
          </button>

          {isStoreMenuOpen && (
            <div id='store-menu' className={styles.storeDropdown}>
              <NavLink
                to='/store'
                end
                className={({ isActive }) =>
                  `${styles.dropdownLink} ${isActive ? styles.dropdownLinkActive : ''}`
                }
                onClick={() => setIsStoreMenuOpen(false)}
              >
                Browse all games
              </NavLink>
              <NavLink
                to='/store/genres'
                className={({ isActive }) =>
                  `${styles.dropdownLink} ${isActive ? styles.dropdownLinkActive : ''}`
                }
                onClick={() => setIsStoreMenuOpen(false)}
              >
                Browse genres
              </NavLink>
              <NavLink
                to='/store/publishers'
                className={({ isActive }) =>
                  `${styles.dropdownLink} ${isActive ? styles.dropdownLinkActive : ''}`
                }
                onClick={() => setIsStoreMenuOpen(false)}
              >
                Browse publishers
              </NavLink>
            </div>
          )}
        </div>
        <Link to='/' className={styles.navLink}>
          Library
        </Link>
        <Link to='/' className={styles.navLink}>
          Community
        </Link>
      </nav>

      {/* Search */}
      <div className={styles.search}>
        <FiSearch className={styles.searchIcon} aria-hidden='true' />

        <input type='text' placeholder='Search games, genres, publishers...' />
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        {/* Notifications */}
        <div className={styles.actionItem}>
          <FiBell aria-hidden='true' />
          <span className={styles.notificationDot} />
        </div>

        {/* Cart */}
        <div className={styles.actionItem}>
          <Link
            to='/cart'
            className={styles.cartLink}
            aria-label={`View cart with ${cartItemCount} ${
              cartItemCount === 1 ? 'item' : 'items'
            }`}
          >
            <FiShoppingBag aria-hidden='true' />
            {cartItemCount > 0 && (
              <span className={styles.cartCount}>{cartItemCount}</span>
            )}
          </Link>
        </div>

        <div className={styles.divider} />

        {user.currentUser ? (
          <Link
            to='/profile'
            className={styles.profile}
            aria-label={`${displayName}'s profile`}
          >
            <div className={styles.avatar}>
              {displayName.charAt(0).toUpperCase()}
              <span className={styles.onlineDot} />
            </div>

            <span className={styles.level}>
              LVL {user.currentUser.profile?.level ?? 1}
            </span>
          </Link>
        ) : (
          <Link to='/login' className={styles.loginLink}>
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Header;
