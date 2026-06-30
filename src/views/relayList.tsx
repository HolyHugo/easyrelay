interface Props {
  relays: Array<{
    id: string;
    name: string;
    description?: string;
    enabled: boolean;
  }>;
}

export const RelayListView = ({ relays }: Props) => {
  return (
    <div className="container">
      <h1>Relays</h1>
      <div
        hx-get="/api/relay"
        hx-trigger="load"
        hx-swap="innerHTML"
        className="relay-list"
      >
        {relays.length === 0 ? (
          <p>No relays configured</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {relays.map((relay) => (
                <tr key={relay.id}>
                  <td>{relay.name}</td>
                  <td>{relay.description || '-'}</td>
                  <td>
                    <span className={relay.enabled ? 'badge-success' : 'badge-danger'}>
                      {relay.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </td>
                  <td>
                    <button
                      hx-get={`/api/relay/${relay.id}`}
                      hx-target="body"
                      className="btn-sm"
                    >
                      Edit
                    </button>
                    <button
                      hx-delete={`/api/relay/${relay.id}`}
                      hx-confirm="Are you sure?"
                      className="btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
