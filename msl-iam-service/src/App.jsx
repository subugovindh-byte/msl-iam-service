import React, { useState } from 'react';
import './App.css';
import UserContainer from './containers/UserContainer.jsx';
import GroupContainer from './containers/GroupContainer.jsx';

import PolicyContainer from './containers/PolicyContainer.jsx';
import PermissionContainer from './containers/PermissionContainer.jsx';
import AssignmentContainer from './containers/AssignmentContainer.jsx';

const TABS = [
  { key: 'users', label: 'Users', component: <UserContainer /> },
  { key: 'groups', label: 'Groups', component: <GroupContainer /> },
  { key: 'assignments', label: 'Assignments', component: <AssignmentContainer /> },
  { key: 'policies', label: 'Policies', component: <PolicyContainer /> },
  { key: 'permissions', label: 'Permissions', component: <PermissionContainer /> },
];

function App() {
  const [tab, setTab] = useState('users');
  return (
    <div>
      <h1>IAM Console</h1>
      <nav style={{ marginBottom: 20 }}>
        {TABS.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)} style={{ marginRight: 8, fontWeight: tab === t.key ? 'bold' : 'normal' }}>
            {t.label}
          </button>
        ))}
      </nav>
      <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 24, minHeight: 200 }}>
        {TABS.find(t => t.key === tab)?.component}
      </div>
    </div>
  );
}

export default App;
