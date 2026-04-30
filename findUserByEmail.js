// apprenant: PRENOM_NOM
// equipe: A|B|C|solo
// seed-w14: 2026-04-21

// TODO — exporte findUserByEmailSafe(pool, email)
// Utilise pool.execute(
//   "SELECT * FROM utilisateurs WHERE email = ?",
//   [email],
// )
// et retourne rows.

export async function findUserByEmailSafe(pool, email) {
  const [rows] = await pool.execute(
    "SELECT * FROM utilisateurs WHERE email = ?",
    [email]
  );

  return rows;
}