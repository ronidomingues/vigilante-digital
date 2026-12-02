/* ==========================================================================
   DetectorColisao - utilitario sem estado (RF-20).
   AABB: dois retangulos alinhados aos eixos se tocam quando se sobrepoem
   no eixo X E no eixo Y ao mesmo tempo. Basta um eixo separado para nao
   haver colisao.
   ========================================================================== */
var VD = VD || {};

VD.DetectorColisao = class DetectorColisao {
  static aabb(a, b) {
    return a.x < b.x + b.largura &&
           a.x + a.largura > b.x &&
           a.y < b.y + b.altura &&
           a.y + a.altura > b.y;
  }
};
