module.exports = {
  presets: [
    ["@babel/preset-env"],
    ["@babel/preset-typescript"]
  ],
  plugins: [
    // Decorators phải đặt trước
    ["@babel/plugin-proposal-decorators", { legacy: true }],

    // Giữ loose: true đồng bộ
    ["@babel/plugin-proposal-class-properties", { loose: true }],
    ["@babel/plugin-transform-private-methods", { loose: true }],
    ["@babel/plugin-transform-private-property-in-object", { loose: true }],

    "@babel/plugin-proposal-object-rest-spread"
  ]
};