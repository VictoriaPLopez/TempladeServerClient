module.exports = (sequelize, DataTypes) => {
  const Atividade = sequelize.define('Usuario', {
    tipo_atividade:DataTypes.STRING,
    distancia_percorrida:DataTypes.INTEGER,
    duracao_atividade:DataTypes.INTEGER,
    quantidade_calorias:DataTypes.INTEGER,
    usuario_id:DataTypes.INTEGER,
  });



    return atividade;
};