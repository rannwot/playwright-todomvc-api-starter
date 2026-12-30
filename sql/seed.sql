INSERT INTO users (id, email, name, active) VALUES
  (1, 'ada.qa@example.com', 'Ada Lovelace', 1),
  (2, 'alan.qa@example.com', 'Alan Turing', 1),
  (3, 'grace.qa@example.com', 'Grace Hopper', 0);

INSERT INTO posts (id, user_id, title, published) VALUES
  (1, 1, 'Draft the smoke checklist', 1),
  (2, 1, 'Notes from exploratory session', 0),
  (3, 2, 'API contract cases', 1),
  (4, 2, 'Selector review', 1),
  (5, 3, 'Archived onboarding notes', 0);
