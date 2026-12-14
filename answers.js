// The code gives the color and word lengths, including punctuation in each word.
// The first SHA-256 hash identifies the answer in saved progress.
const answers = [
  {
    code: 'W4_2_3_5',
    hashes: [
      '5bda42eda27563b0d6893bc4e22981351f0684b36f1450826eba23acb313c078',
      'aaa6eb30e1b105dcf4bd2d25ec42db3f6597693c9abb29c9c4bbaaa04ac947f4',
      'fbc9e2267ac1ad6506f271ca863306849ff73d978e5a4e7da7c7c76ef1a77ca1',
    ],
  },
  {
    code: 'W8_10',
    hashes: [
      '4419ed37a2923e10c70ab333cac036619b486801edce30468cea2f621224befe',
      'a7235ed1533414063eb716919737c8f1546cebe174ba615e4eae48b44facc1ed',
      '1f56623336f19b42996f739284691772c96e24479202fd381d23050fbbcd92fe',
    ],
  },
  {
    code: 'U9_7',
    hashes: [
      '2b2cf598e8de15d1fca5e36c009466fe35c647d6bfaaa0633f42f2af85f94f82',
      '12efdc9d535bb3d22c0a828bb5674f5daa1253231263937c2fe4f31501246e2c',
      '0bda024123db86a69ca13cda9fd2925e27beb8ff5903784c02abfb5ac8592e9e',
    ],
  },
  {
    code: 'W9_8',
    hashes: [
      '9928e64a7154137356d8ace19efd1752dfa466b62634a7c09aebc4e7b6948ec1',
      '5bf2d7667589fa5b31403befbf7836edcfb890b8b0dde15cbbd9b0f9a156457c',
      'c4d3dc7790eecc07ef9a301384cfcabacb44a09f8aeb869d67984cf29ad43fce',
    ],
  },
  {
    code: 'B9_8',
    hashes: [
      '0bfdbc806668e60924c4f9b8ea3eccbc4cd6182cfb2d77289b01de536c8b5c0c',
      'fca5db7e28a7a49b6de5666c660d767bf1645d9aabaa716d878ddcd236e49583',
      '355fea0040e25cd4c9dba71c09cb63396c71dc715ee9066b50a1b71dbeabe93d',
    ],
  },
  {
    code: 'G6_5_2_8',
    hashes: [
      '9bd51b957de477739800efd4abfbff7943c5d50bd97bf8d4b4382a6d98283854',
      '46230d6357c11acf1afe2b2c8a6d2bbdc71d709573e2d5230eac23950a8e1ca4',
      'dad1863d07f51cd65f62bc9f80be39c6d61fc9b1aa9ba7030511e3c9d3145bc7',
    ],
  },
  {
    code: 'W7_4_2_7',
    hashes: [
      'b297a02ee571391089890f9032a036924a7b15d30e840bd9a5f93bec2bc3c30d',
      '7340cfbc132c662cc34fce7f3c98b2aaa716b14872b7c0edc8517637a913c39d',
      '6c0ed722d33fc67ff2788dcc4e2b6220e8ed4512b8e49234173ff7761e8fed28',
    ],
  },
  {
    code: 'W8_11_6',
    hashes: [
      'c3dd354aadefe160372cb2560267e8376af1188059d515da852e8edae133341f',
      '02d1810f57cb14f36e9e6ebb1bd23e6194e9e93b05c391b258f2f376cdef4322',
      '2e469f72ef0ea2b7e46ba3f1eefe9a6468c5d4bac09cb8c93914cf4f844443f8',
    ],
  },
  {
    code: 'A9_11',
    hashes: [
      '1f4b73d349a5c4f826cc58a9e641c65bb08b4b716207ded82e7786abd8e36670',
      '2809f817964f906a327cbf6187933810cbdb332b83e39f08740764966f47c30b',
      'af9dbc5a39e9f8af06b95b35c3a4369ff29731f868d0b658c5b19d0c570bb92d',
    ],
  },
  {
    code: 'W3_11_2_7',
    hashes: [
      '48269d2edc96df0828b656c80a6bf5cf18915cd76f23b4e894742c6ba3d9191a',
      '42fd08366a0248ffbd7b9f90da97c84be01a94c7435467e55b5c08803195aff7',
      'e6e18be9d53f2e649e498d5a8cf6e62100888c2c4ca86348490c34ef95e97239',
      'bcbdeed6a45d77da3ada97e5fe98e4905dfd16d0a31f74d9428b57c6ddd11b79',
    ],
  },
  {
    code: 'B8_2_3_6',
    hashes: [
      'd14bc5d16095252d0bd3eea880f8d5a7497b01e59f1f2abe2069f673cec3ac36',
      '3816d13f50006ca43f8be5577bd68be7ac956ae33e71900bf258aa4e1e933f42',
      '8a06b03b1fbdf71b5ceb6a2c0b2719e5dd0de05f8f663a69fdcb6f5f5dbbed30',
    ],
  },
  {
    code: 'G7_13',
    hashes: [
      '3af0125da17fa81f57d2606e9186cfa64075f58a4a2861bcae50d0662ac0455b',
      '636a1d3c8b6f0d46245310fe1d1289abd153acf392b0eb803dabf62fce10a5c4',
      '4aab48f0143c534e98b4cdaa96e05d9c8c45a574faaace3577008a0b2711ae07',
    ],
  },
  {
    code: 'B8_8',
    hashes: [
      '2d7f4743118aef87590976ae7eaa9087f48fee5ab93f89fdd0b9cc52d6948eb6',
      '64fa4c11947a27a9141b6cbfca6b5e664e2c5aa98747d1e70cbbfe2bfbdbc1ec',
      'bb9b9010711b7c1fdc45ee0663af8732ae4c64fe099af4580ac2318a3282d1ac',
    ],
  },
  {
    code: 'U9_7b',
    hashes: [
      'bcf1d11458dcc19b5a7678e758f50d97d445cc0c62fe022a3a1b9a52391c7d7c',
      '4e1b10751c1c30dfac61e481fab2cec88dc02e41574218fa136e0d123cbaf6b7',
      '27c3b5ee364bcfaff9dcef2b198c9632a5425f3972359b34e745b0a62b274ada',
    ],
  },
  {
    code: 'W7_9',
    hashes: [
      'cb372777339d9911b8824cb0570cc1ba27553b8b781bc39b165fc7a6fb1962d9',
      'dfa1c4950ce4108446077070da5896b0bc7e162327076871ff8d451a8184b49e',
      '7befb63008490b292a1ff7f8dff4ae656d399626e6fefb53f31280d86929eda8',
    ],
  },
  {
    code: 'W6_7_9',
    hashes: [
      '98595835e719acea4e884b10b7c94e691c3e1858dc91a07686fe7e94b77464cf',
      'f2c74b921523758d8594fafd178ff86f5cfc2aa895af1b645b1e99dc4f8c46bf',
      '21bf4e6c0a26067c3be9d442ef23e8c1872bb3a32c4db0392dd6975d895ad866',
    ],
  },
  {
    code: 'B9_10',
    hashes: [
      '83eaf87f33933deb24faa86b00afa0a35eede0152adffaa055b8bd4be30ca794',
      'fb5bf1747bdf1c7100c5b60b5af6e6c2f886183436b8f85603efbfdfd370e037',
      'a7afd489a6b40ad7750108fe203291c6b49c3dae72947975f7cdfb22abe0bb83',
      'cd9b44a2a9bedd6aec78410b20c96ad3653f9f6bc5a3bf3a3cb7467b934df414',
    ],
  },
  {
    code: 'A11_9',
    hashes: [
      '4669cb1624f3188bfc86e732c54eef7ee0327ce59a983c5c1d5d364c85c23adc',
      'a14144c14ebf75f7028d7548f6224b86c8f316cac3480b50255124db13976d8f',
      '9f6bc9e5edd3b38acae6794c05c887904bfaa6fe3a5e9f2ab1833a8aa212f6bf',
    ],
  },
  {
    code: 'W7_8_7',
    hashes: [
      '517eedf06ba95ef462940c27d299a56f39fea5574d3566a440d4ff23b26b4ca1',
      'bde57c7c691c64656d4e5cd8cb27a02d711823730f58571a6b4fed82197f9e3a',
      '7cccd9d18f6e2ac7f7448dd522d2614233452de640f941c5625abe8e583dc021',
    ],
  },
  {
    code: 'Z8_6_7',
    hashes: [
      'bc19da8789ff7468fed3be534c99196e508d8a9b3de6dd6c86074f344c6ea4a9',
      'cfa161d1b4109f42c972b17cdf7ab9b3d335d337e47f24d25e6bfa82ae585261',
      '316b2d4709d31c5b2f6ffeaf3a183ba98c0f07090e9b5494d912cd5ccaaa1bd7',
    ],
  },
  {
    code: 'B4_8_5_4',
    hashes: [
      '17a75506c0945f9ac63a75675664527aa323ad5f9e2024805a6724f96ef56ca6',
      '56060dfe91ab75d32f68fdabaf3873b979395733d1a398f22b3a9b162556ad88',
      '8bb975298e64f4d806f861a63ff4fe72aa6a487c6a09eb66682c6d90d4eb9488',
    ],
  },
  {
    code: 'G8_9',
    hashes: [
      'e162bb1671b87dbbb5014e98702d58fd8f3f0e93872d7b13ee79b104febc41fb',
      '0d2f8f535446c671abe3e867af0aa5e775ba660a6a130c265cf8593f3ff930db',
      'a8626a8fc12438f21c3c13d3958c032aeb4b8cd8f7c7ba589cef47edda271dd6',
    ],
  },
  {
    code: 'U5_11',
    hashes: [
      'f3f1850afb03cc95011d6ab388d6c55a339068e21cb40761576c628cc1b51a97',
      'd7aed2daf7a96629ba73eaec04eec00ed6cc65d1030ca4dddd0c3279eabc6260',
      '85981e060db7fdaf5d1a87d9a9a5709834ec9c865c33c7c54a0388819b7eb883',
    ],
  },
  {
    code: 'G7_8',
    hashes: [
      '2512930d0e22b4eccb2178ebdf2edab1806aea855bf9e0e65d2af898a57bd3e5',
    ],
  },
  {
    code: 'G7_10',
    hashes: [
      'cb24a4c0fac0ead459e32854163cefc511536a7fe7e55ddda48c9bbe665da6a3',
      'e0f2f2c678393fdd7f4de5dc45d825b39b984d14eed8676520391e05da8feba6',
      'f5563d075945ea99a836945711fd38db6fb692ff0bfb5988b90e17fa286c17d6',
    ],
  },
  {
    code: 'R6_7',
    hashes: [
      'f49b0b8656fc335147240f5a464e024abe98bc87bc1a5d40f816625ed512257e',
      '852bb7d59eb7ed1002b6250655f36965ef0b208bff3ff114477b09a82eb0a7c2',
      '698d189c075e4cd6d9ffde4ad5c9f72f4625b85f0adcf92f8cbac42add9393c9',
    ],
  },
  {
    code: 'B7_2_6',
    hashes: [
      'fd0281dd2cb53fb8849cdf23ce4b22c59fdc6c8c6c3f482fe0f79e9182d1ed4e',
      '6b44db5d8eefbc2980652aeca391a71063fd5b2fc1adb36b905e97ddc85aed11',
      'f69888f4ee357237af6ba82e16d08a591e5b0dc04ebce130d4b226e279bf43e0',
      '82bf578bad7535deee43e63d34c465c06600b1d6b6218c4f1a9ae4be4e4f2ce1',
    ],
  },
];
