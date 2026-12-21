# Little Friends — A gift for a friend

[Українською](README.uk.md)

I made this fork of [the original KuroCat](https://github.com/qianyiai/KuroCat) as a gift for a friend. It features her own cats, so they can keep her company on her desktop while she types.

This fork supports only the desktop app for Windows, macOS, and Linux.

On Windows, Little Friends starts in the language you selected during installation. To switch to Ukrainian later, right-click the cat and choose **System → Language → Українська**.

## Run the desktop app

Install Node.js, Rust, and the [Tauri prerequisites for your operating system](https://v2.tauri.app/start/prerequisites/). Then run:

```bash
git clone https://github.com/iluhaar/KuroCat.git
cd KuroCat
npm ci
npm run tauri:dev
```

To build a release for your desktop, run `npm run tauri:build`.

## Credits and license

Thanks to [qianyiai and the KuroCat contributors](https://github.com/qianyiai/KuroCat/graphs/contributors) for creating the original app and sharing it under the [MIT License](LICENSE).

The BigFish assets are adapted from [PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet), based on [QCYTSN/dsh-dafeiyu](https://github.com/QCYTSN/dsh-dafeiyu). See their [MIT license](src/assets/dafeiyu/LICENSE-MIT.txt).
