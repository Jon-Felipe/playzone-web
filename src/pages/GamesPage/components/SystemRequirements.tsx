import { useState } from 'react';

import type { SystemRequirements as GameSystemRequirements } from '../../../types/game';
import styles from '../GamesPage.module.css';

type RequirementLevel = keyof GameSystemRequirements;

const requirementTabs = [
  { id: 'minimum', label: 'Minimum' },
  { id: 'recommended', label: 'Recommended' },
  { id: 'rayTracingUltra', label: 'Ray Tracing' },
] as const satisfies ReadonlyArray<{
  id: RequirementLevel;
  label: string;
}>;

interface SystemRequirementsProps {
  requirements: GameSystemRequirements;
}

function SystemRequirements({ requirements }: SystemRequirementsProps) {
  const [requirementLevel, setRequirementLevel] =
    useState<RequirementLevel>('minimum');
  const selectedRequirements = requirements[requirementLevel];
  const requirementFields = [
    { label: 'Operating System', value: selectedRequirements.operatingSystem },
    { label: 'Processor', value: selectedRequirements.processor },
    { label: 'Memory', value: selectedRequirements.memory },
    { label: 'Graphics', value: selectedRequirements.graphics },
    { label: 'Storage', value: selectedRequirements.storage },
    { label: 'DirectX', value: selectedRequirements.directX },
  ];

  return (
    <section className={styles.requirementsSection}>
      <div className={styles.requirementsHeader}>
        <div>
          <span>HARDWARE PROFILE</span>
          <h2>System Requirements</h2>
        </div>

        <div className={styles.requirementTabs} role="group">
          {requirementTabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              className={requirementLevel === tab.id ? styles.activeTab : ''}
              aria-pressed={requirementLevel === tab.id}
              onClick={() => setRequirementLevel(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.requirementsGrid}>
        {requirementFields.map((field) => (
          <div className={styles.requirementItem} key={field.label}>
            <span>{field.label}</span>
            <strong>{field.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SystemRequirements;
