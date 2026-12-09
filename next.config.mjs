export default {
  poweredByHeader: false,
  async redirects() {
    return [{source: '/', destination: '/fa', permanent: false}];
  },
};
