import { useEffect, useState } from 'react';
import { PlayCircle, Newspaper, Megaphone, ExternalLink } from 'lucide-react';
import { apiRequest } from '../services/api';
import { useLang } from '../context/LangContext';
import { CardSkeleton } from '../components/common/Skeleton';

function getYoutubeEmbedUrl(url = '') {
  const match = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function MediaPage() {
  const { t } = useLang();
  const [posts, setPosts] = useState([]);
  const [type, setType] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const q = type !== 'all' ? `?type=${type}` : '';
    apiRequest(`/media${q}`)
      .then((data) => setPosts(data.posts || []))
      .finally(() => setLoading(false));
  }, [type]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 space-y-8">
      <div className="rounded-3xl bg-primary p-7 text-white islamic-pattern sm:p-9">
        <h1 className="text-3xl font-bold sm:text-4xl">
          {t('سوشل میڈیا و اسٹوڈیو پراجیکٹ', 'Media & Studio Updates')}
        </h1>
        <p className="mt-2 max-w-2xl text-white/85">
          {t(
            'مستند اسلامی رہنمائی ویڈیوز، مضامین اور فاؤنڈیشن کے تازہ ترین اعلانات۔',
            'Videos, articles, and official announcements from Faizane Shariat Foundation.'
          )}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            ['all', t('سب دیکھیں', 'All')],
            ['video', t('ویڈیوز', 'Videos')],
            ['article', t('مضامین', 'Articles')],
            ['announcement', t('اعلانات', 'Announcements')],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setType(key)}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                type === key
                  ? 'bg-gold text-primary'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <CardSkeleton count={6} className="h-56" />
        ) : posts.length ? (
          posts.map((post) => {
            const ytEmbed = post.type === 'video' ? getYoutubeEmbedUrl(post.mediaUrl) : null;
            const Icon =
              post.type === 'video' ? PlayCircle : post.type === 'announcement' ? Megaphone : Newspaper;

            return (
              <article key={post._id} className="card-surface flex flex-col overflow-hidden">
                {ytEmbed && (
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      src={ytEmbed}
                      title={post.titleUr}
                      className="h-full w-full"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1.5 font-bold text-emerald-brand">
                        <Icon className="h-4 w-4 text-gold" />
                        {post.type === 'video'
                          ? t('ویڈیو', 'Video')
                          : post.type === 'announcement'
                          ? t('اعلان', 'Announcement')
                          : t('مضمون', 'Article')}
                      </span>
                      <span className="font-latin text-muted">
                        {new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-PK')}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-primary">{post.titleUr}</h2>
                    {post.descriptionUr && (
                      <p className="mt-2 text-sm text-muted">{post.descriptionUr}</p>
                    )}
                    {post.tags?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-canvas px-2.5 py-0.5 text-xs text-muted"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {post.mediaUrl && !ytEmbed && (
                    <a
                      href={post.mediaUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline mt-4 w-full text-xs"
                    >
                      <ExternalLink className="h-4 w-4" />
                      {t('لنک کھولیں', 'Open Link')}
                    </a>
                  )}
                </div>
              </article>
            );
          })
        ) : (
          <div className="card-surface col-span-full p-10 text-center text-muted">
            {t('فی الحال کوئی میڈیا پوسٹ موجود نہیں۔', 'No media posts published yet.')}
          </div>
        )}
      </div>
    </div>
  );
}
