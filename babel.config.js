module.exports = {
  presets: [
    ["@babel/preset-env"],
    ["@babel/preset-typescript"]
  ],
  plugins: [
    // Decorators phải được đặt TRƯỚC class-properties
    ["@babel/plugin-proposal-decorators", { legacy: true }],
    ["@babel/plugin-proposal-class-properties", { loose: true }],
    "@babel/plugin-proposal-object-rest-spread"
  ]
};