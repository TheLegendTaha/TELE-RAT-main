const parsedId = Number(process.env.ID);
module.exports = {
  token: process.env.TOKEN || '8223459311:AAF7jyhTxCzNCs-nL-6OdJ-XeXwIyIgUPjc',
  id: isNaN(parsedId) ? 1630822492 : parsedId // replace 12345.. with your telegram chat id
};
