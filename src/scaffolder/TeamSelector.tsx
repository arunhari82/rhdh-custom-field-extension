import React, { useEffect, useState } from 'react';
import { createScaffolderFieldExtension } from '@backstage/plugin-scaffolder-react';

let cachedTeams: string[] | null = null;

export const TeamSelector = createScaffolderFieldExtension<string>({
  name: 'TeamSelector',
  component: ({ value: formValue, onChange, uiSchema, schema, required }) => {
    const [teams, setTeams] = useState<string[]>(cachedTeams ?? []);
    const [loading, setLoading] = useState(!cachedTeams);
    const [error, setError] = useState<string | null>(null);

    // Local state for the selected value
    const [value, setValue] = useState<string>(formValue ?? '');

    const apiUrl =
      (uiSchema?.['ui:options']?.apiUrl as string) ||
      'https://dummyjson.com/users';

    // Fetch teams
    useEffect(() => {
      if (cachedTeams) return;

      const fetchTeams = async () => {
        try {
          const res = await fetch(apiUrl);
          if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
          const data = await res.json();
          const names = (data.users || []).map(
            (u: any) => `${u.firstName} ${u.lastName}`,
          );
          cachedTeams = names;
          setTeams(names);
          setLoading(false);
        } catch (e: any) {
          setError(e.message);
          setLoading(false);
        }
      };

      fetchTeams();
    }, [apiUrl]);

    // Sync local value with form value
    useEffect(() => {
      if (formValue !== value) {
        setValue(formValue ?? '');
      }
    }, [formValue]);

    // Ensure current value is included in options
    const allTeams = React.useMemo(() => {
      if (value && !teams.includes(value)) {
        return [value, ...teams];
      }
      return teams;
    }, [teams, value]);

    if (loading) return <div>Loading teams…</div>;
    if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

    const handleChange = (v: string) => {
      setValue(v);      // update local state
      onChange(v);      // update Scaffolder form state
    };

    return (
      <div>
        <label htmlFor="team-select">
          {schema.title || 'Select Team'}
          {required ? ' *' : ''}
        </label>

        <select
          id="team-select"
          value={value}
          onChange={e => handleChange(e.target.value)}
          style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
        >
          <option value="">-- Select a Team --</option>
          {allTeams.map(team => (
            <option key={team} value={team}>
              {team}
            </option>
          ))}
        </select>
      </div>
    );
  },
});
