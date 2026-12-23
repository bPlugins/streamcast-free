import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import HeaderBase from '../../../../bpl-tools/Admin/Header/Base';
import Button from '../../../../bpl-tools/Components/Button/Button';

// The free header without the padlock icon: a plain link to the Pricing tab.
const Header = (props) => <HeaderBase {...props} buttons={<>
  {props.displayOurPlugins && <a className='linkButton' href='#our-plugins'>{__('Our Plugins', 'streamcast')}</a>}

  <Button className='upgrade' href='#pricing'>{__('See Pro plans', 'streamcast')}</Button>
</>} />;

const navigation = [
  { name: __('Welcome', 'streamcast'), href: '/welcome' },
  { name: __('Demos', 'streamcast'), href: '/demos' },
  { name: __('Pricing', 'streamcast'), href: '/pricing' },
  { name: __('Feature Comparison', 'streamcast'), href: '/feature-comparison' }
];

const Layout = (props) => { 

  const location = useLocation();

  return <div className='bPlDashboard'>
    <Header {...props}>
      <nav className='bPlDashboardNav'>
        {navigation?.map((item, index) => <Link
          key={index}
          to={item.href}
          className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
        >
          {item.name}
          </Link>)}
      </nav>
    </Header>

    <main className='bPlDashboardMain'>
      <Outlet />
    </main>
  </div>
}
export default Layout;