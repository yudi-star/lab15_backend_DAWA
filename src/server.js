const app = require('./app');
const sequelize = require('./config/database');
require('dotenv').config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✓ Conexión a la base de datos establecida');

    if (process.env.NODE_ENV === 'production') {
      await sequelize.sync();
      console.log('✓ Modelos sincronizados (producción)');
    } else {
      await sequelize.sync({ alter: true });
      console.log('✓ Modelos sincronizados (desarrollo)');
    }

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`✓ Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('✗ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();