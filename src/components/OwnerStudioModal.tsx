import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FolderKanban,
  ImagePlus,
  Inbox,
  Instagram,
  KeyRound,
  Lock,
  LogOut,
  PackagePlus,
  PenSquare,
  Plus,
  Trash2,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import type { BrandProfile, InquiryRecord, InstagramPost, OwnerUpdate, Product, Project, UploadedAsset } from '../types';
import { api, setOwnerToken } from '../lib/api';
import { CATALOG_CATEGORIES } from './Collections';

interface OwnerStudioModalProps {
  open: boolean;
  isAuthed: boolean;
  brand: BrandProfile;
  products: Product[];
  projects: Project[];
  instagramPosts: InstagramPost[];
  ownerUpdates: OwnerUpdate[];
  assets: UploadedAsset[];
  onClose: () => void;
  onAuthChange: (authed: boolean) => void;
  onRefreshData: () => Promise<void>;
}

type StudioTab = 'upload' | 'products' | 'instagram' | 'owner' | 'projects' | 'inquiries';

function QuickAssetPicker({
  assets,
  allowVideo = false,
  onSelect,
}: {
  assets: UploadedAsset[];
  allowVideo?: boolean;
  onSelect: (url: string) => void;
}) {
  const list = allowVideo ? assets : assets.filter((a) => !a.mime_type.startsWith('video/'));
  if (list.length === 0) return null;
  return (
    <div className="pt-1">
      <p className="text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-2">
        Quick-Pick Uploaded Media ({list.length})
      </p>
      <div className="flex flex-wrap gap-2">
        {list.slice(0, 8).map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => onSelect(a.url)}
            className="px-2.5 py-1.5 rounded-full bg-[#162E22] border hairline text-[10px] text-[#E5C98B] hover:border-[#E5C98B] inline-flex items-center gap-1.5 max-w-[190px]"
          >
            {!a.mime_type.startsWith('video/') && (
              <img src={a.url} alt="" className="w-4 h-4 rounded-full object-cover shrink-0" />
            )}
            <span className="truncate">{a.caption || a.original_name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function OwnerStudioModal({
  open,
  isAuthed,
  brand,
  products,
  projects,
  instagramPosts,
  ownerUpdates,
  assets,
  onClose,
  onAuthChange,
  onRefreshData,
}: OwnerStudioModalProps) {
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<StudioTab>('upload');
  const [toast, setToast] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);

  // Upload state
  const [uploadSection, setUploadSection] = useState('commercial');
  const [uploadCaption, setUploadCaption] = useState('');

  // Product form
  const [prodTitle, setProdTitle] = useState('');
  const [prodCat, setProdCat] = useState('Corporate Offices');
  const [prodPrice, setProdPrice] = useState('');
  const [prodDims, setProdDims] = useState('Custom Commercial / Turnkey Spec');
  const [prodMat, setProdMat] = useState('CenturyPly BWP + Action Tesa HDHMR');
  const [prodHw, setProdHw] = useState('Hettich Germany Soft-Close');
  const [prodDesc, setProdDesc] = useState('');
  const [prodImg, setProdImg] = useState('./media/project-commercial-atrium.png');

  // Instagram form
  const [igTitle, setIgTitle] = useState('');
  const [igUrl, setIgUrl] = useState('https://www.instagram.com/woodsideluxurykitchenwardrobe/');
  const [igMediaUrl, setIgMediaUrl] = useState('./media/reel-craftsmanship-1.mp4');
  const [igType, setIgType] = useState<'reel' | 'photo'>('reel');
  const [igTag, setIgTag] = useState('Commercial B2B');
  const [igCaption, setIgCaption] = useState('');

  // Owner story + profile form
  const [profileForm, setProfileForm] = useState<BrandProfile>(brand);
  const [dispatchHeadline, setDispatchHeadline] = useState('');
  const [dispatchAuthor, setDispatchAuthor] = useState(brand.founderName || 'Priyansh Dhawan');
  const [dispatchTag, setDispatchTag] = useState('Commercial Update');
  const [dispatchImg, setDispatchImg] = useState('./media/factory-cnc-milling.jpg');
  const [dispatchStory, setDispatchStory] = useState('');
  const [newPass, setNewPass] = useState('');

  // Project form
  const [projTitle, setProjTitle] = useState('');
  const [projSeg, setProjSeg] = useState('Commercial Turnkey');
  const [projLoc, setProjLoc] = useState('Dwarka Expressway, Gurugram');
  const [projArea, setProjArea] = useState('6,500 sq. ft.');
  const [projScope, setProjScope] = useState('Corporate Cabins, Reception & Turnkey Joinery');
  const [projImg, setProjImg] = useState('./media/project-commercial-atrium.png');
  const [projDesc, setProjDesc] = useState('');

  useEffect(() => {
    setProfileForm(brand);
  }, [brand]);

  useEffect(() => {
    if (open && isAuthed) {
      api
        .getInquiries()
        .then((r) => setInquiries(r.inquiries))
        .catch(() => {});
    }
  }, [open, isAuthed]);

  if (!open) return null;

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      const res = await api.ownerLogin(passcode);
      setOwnerToken(res.token);
      onAuthChange(true);
      setPasscode('');
      notify(`Welcome, ${brand.founderName}. Owner Studio unlocked.`);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Login failed.');
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = () => {
    setOwnerToken(null);
    onAuthChange(false);
  };

  const handleFileUpload = async (file: File, section: string, caption = '', onDone?: (url: string) => void) => {
    setBusy(true);
    try {
      const res = await api.uploadMedia(file, section, caption);
      await onRefreshData();
      if (onDone) onDone(res.asset.url);
      notify(`Uploaded ${file.name} successfully.`);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1711]/92 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="card-luxe max-w-6xl w-full min-h-[75vh] max-h-[92vh] flex flex-col overflow-hidden"
      >
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#0B1711] border-b hairline flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border hairline bg-[#264D38]/60 flex items-center justify-center text-[#E5C98B]">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8A45D]">WoodSide by Priyali (Woodside Habitat) CMS</p>
              <h2 className="font-display text-xl text-[#F4EFE3]">Owner Studio &amp; Media Manager</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {isAuthed && (
              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-full border hairline text-[10px] tracking-[0.18em] uppercase text-[#B4C0B7] hover:text-[#E5C98B] inline-flex items-center gap-1.5"
              >
                <LogOut className="w-3.5 h-3.5" /> Lock Studio
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Owner Studio"
              className="p-2.5 rounded-full border hairline text-[#E5C98B] hover:bg-[#1D3A2B]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {toast && (
          <div className="px-6 py-2.5 bg-[#264D38]/85 border-b hairline text-xs text-[#E5C98B] flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C8A45D] shrink-0" /> {toast}
          </div>
        )}

        {/* Authentication View */}
        {!isAuthed ? (
          <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
            <form onSubmit={handleLogin} className="max-w-md w-full card-luxe p-7 sm:p-9 space-y-5">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-[#264D38]/55 border hairline flex items-center justify-center">
                  <KeyRound className="w-6 h-6 text-[#C8A45D]" />
                </div>
                <h3 className="font-display text-2xl text-[#F4EFE3]">Owner Verification</h3>
                <p className="text-xs text-[#B4C0B7] mt-1.5 leading-relaxed">
                  Private portal for <strong className="text-[#F4EFE3]">{brand.founderName}</strong> to upload
                  project photos &amp; videos, publish Instagram Reels, edit commercial offerings, and manage client
                  inquiries.
                </p>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.22em] uppercase text-[#C8A45D] mb-1.5">
                  Owner Passcode
                </label>
                <div className="relative">
                  <input
                    type={showPasscode ? 'text' : 'password'}
                    required
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter owner passcode"
                    autoComplete="current-password"
                    className="w-full rounded-xl bg-[#11241B] border hairline pl-4 pr-11 py-3 text-sm text-[#F4EFE3] focus:outline-none focus:border-[#E5C98B]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPasscode((v) => !v)}
                    aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#B4C0B7] hover:text-[#E5C98B]"
                  >
                    {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authError && (
                <p role="alert" className="text-xs text-red-300 bg-red-950/35 border border-red-400/40 rounded-xl px-3.5 py-2.5">
                  {authError}
                </p>
              )}

              <button type="submit" disabled={busy} className="btn btn-gold w-full">
                {busy ? 'Verifying...' : 'Unlock Owner Studio'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar Navigation */}
            <nav className="md:w-64 bg-[#0B1711]/88 border-b md:border-b-0 md:border-r hairline p-3 flex md:flex-col gap-1.5 overflow-x-auto shrink-0">
              {[
                { id: 'upload', label: 'Upload Photos & Media', icon: ImagePlus },
                { id: 'products', label: 'Solutions & Products', icon: PackagePlus },
                { id: 'instagram', label: 'Instagram & Reels', icon: Instagram },
                { id: 'owner', label: 'Owner Profile & Notes', icon: UserCheck },
                { id: 'projects', label: 'Portfolio Projects', icon: FolderKanban },
                { id: 'inquiries', label: `Client Leads (${inquiries.length})`, icon: Inbox },
              ].map((t) => {
                const Icon = t.icon;
                const active = tab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id as StudioTab)}
                    className={`px-3.5 py-2.5 rounded-xl text-left text-xs flex items-center gap-2.5 border whitespace-nowrap transition-colors ${
                      active
                        ? 'bg-[#264D38]/75 border-[#E5C98B] text-[#F4EFE3]'
                        : 'border-transparent text-[#B4C0B7] hover:text-[#F4EFE3] hover:bg-[#162E22]'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#C8A45D] shrink-0" />
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Active Tab Body */}
            <div className="flex-1 p-5 sm:p-8 overflow-y-auto space-y-8">
              {/* TAB 1: UPLOAD PHOTOS & MEDIA */}
              {tab === 'upload' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl text-[#F4EFE3]">Upload Site Photos &amp; Video Reels</h3>
                    <p className="text-xs text-[#B4C0B7] mt-1">
                      Upload JPG, PNG, WEBP photos or MP4/MOV reels directly from phone or desktop — then attach them in
                      one click to Solutions, Instagram Reels, Owner Notes, or Portfolio Projects.
                    </p>
                  </div>

                  <div className="p-6 rounded-2xl border border-dashed border-[#C8A45D]/55 bg-[#11241B]/75 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-1">
                          Destination Category
                        </label>
                        <select
                          value={uploadSection}
                          onChange={(e) => setUploadSection(e.target.value)}
                          className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                        >
                          <option value="commercial">Commercial Offices &amp; Turnkey</option>
                          <option value="salons">Luxury Salons &amp; Retail Showrooms</option>
                          <option value="kitchens">Modular Kitchens &amp; Pantries</option>
                          <option value="wardrobes">Modular Wardrobes</option>
                          <option value="reels">Instagram Video Reel</option>
                          <option value="founders">Founder / Studio Portrait</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-1">
                          Caption / Reference Name
                        </label>
                        <input
                          value={uploadCaption}
                          onChange={(e) => setUploadCaption(e.target.value)}
                          placeholder="e.g., Signature Global Clubhouse Reception"
                          className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                        />
                      </div>
                    </div>

                    <label className="flex flex-col items-center justify-center py-8 rounded-2xl cursor-pointer border hairline-soft bg-[#162E22]/55 hover:bg-[#162E22] transition-colors">
                      <Upload className="w-8 h-8 text-[#C8A45D] mb-2" />
                      <span className="text-sm text-[#F4EFE3] text-center px-4">
                        {busy ? 'Uploading media...' : 'Click to Choose Photo or Video File (Max 40MB)'}
                      </span>
                      <input
                        type="file"
                        accept="image/*,video/mp4,video/webm,video/quicktime"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(file, uploadSection, uploadCaption);
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <h4 className="text-xs tracking-[0.22em] uppercase text-[#E5C98B] mb-3">
                      Uploaded Media Library ({assets.length})
                    </h4>
                    {assets.length === 0 ? (
                      <p className="text-xs text-[#B4C0B7]">
                        No custom uploads yet. Upload your first photo or reel above to reuse across any section.
                      </p>
                    ) : (
                      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {assets.map((a) => (
                          <div key={a.id} className="p-3 rounded-2xl bg-[#11241B] border hairline-soft space-y-2.5">
                            <div className="aspect-[16/10] rounded-xl bg-black overflow-hidden border hairline-soft">
                              {a.mime_type.startsWith('video/') ? (
                                <video src={a.url} controls className="w-full h-full object-cover" />
                              ) : (
                                <img src={a.url} alt={a.original_name} className="w-full h-full object-cover" />
                              )}
                            </div>
                            <p className="text-xs text-[#F4EFE3] truncate">{a.caption || a.original_name}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {!a.mime_type.startsWith('video/') && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await api.updateBrandProfile({ foundersPhotoUrl: a.url });
                                    await onRefreshData();
                                    notify(`Updated ${brand.founderName} showcase photo.`);
                                  }}
                                  className="px-2.5 py-1 rounded-full text-[10px] border hairline text-[#E5C98B] hover:bg-[#264D38]"
                                >
                                  Set Founder Photo
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(a.url);
                                  notify(`Copied path: ${a.url}`);
                                }}
                                className="px-2.5 py-1 rounded-full text-[10px] border hairline text-[#C8A45D]"
                              >
                                Copy URL
                              </button>
                              <button
                                type="button"
                                onClick={async () => {
                                  await api.deleteAsset(a.id);
                                  await onRefreshData();
                                  notify('Removed uploaded asset.');
                                }}
                                aria-label="Delete asset"
                                className="ml-auto p-1 text-[#B4C0B7] hover:text-red-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS & COMMERCIAL SOLUTIONS */}
              {tab === 'products' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addProduct({
                          title: prodTitle,
                          category: prodCat,
                          price_label: prodPrice,
                          dimensions: prodDims,
                          core_material: prodMat,
                          hardware_brand: prodHw,
                          description: prodDesc,
                          image_url: prodImg,
                          featured: true,
                        });
                        await onRefreshData();
                        setProdTitle('');
                        setProdDesc('');
                        notify('Published new commercial/modular listing!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Error saving product.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 rounded-2xl bg-[#11241B] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F4EFE3]">Add Commercial System or Furniture Piece</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={prodTitle}
                        onChange={(e) => setProdTitle(e.target.value)}
                        placeholder="System / piece title (e.g., Executive MD Cabin System)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <select
                        value={prodCat}
                        onChange={(e) => setProdCat(e.target.value)}
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      >
                        {CATALOG_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        required
                        value={prodPrice}
                        onChange={(e) => setProdPrice(e.target.value)}
                        placeholder="Price label (e.g., Starting ₹1,750 / sq. ft.)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={prodDims}
                        onChange={(e) => setProdDims(e.target.value)}
                        placeholder="Scale / Dimensions"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={prodMat}
                        onChange={(e) => setProdMat(e.target.value)}
                        placeholder="Core Material (CenturyPly, Action Tesa, Fenix)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={prodHw}
                        onChange={(e) => setProdHw(e.target.value)}
                        placeholder="Hardware Brand"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        required
                        value={prodImg}
                        onChange={(e) => setProdImg(e.target.value)}
                        placeholder="Image URL or upload file ->"
                        className="flex-1 min-w-[200px] rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <label className="px-4 py-2.5 rounded-full border hairline text-xs text-[#E5C98B] cursor-pointer hover:bg-[#264D38]">
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'products', prodTitle || f.name, (url) => setProdImg(url));
                          }}
                        />
                      </label>
                    </div>
                    <QuickAssetPicker assets={assets} onSelect={(url) => setProdImg(url)} />
                    <textarea
                      required
                      rows={2}
                      value={prodDesc}
                      onChange={(e) => setProdDesc(e.target.value)}
                      placeholder="Craftsmanship, finish & commercial scope description..."
                      className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      <Plus className="w-3.5 h-3.5" /> Publish to Catalog
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    <h4 className="text-xs tracking-[0.22em] uppercase text-[#E5C98B]">
                      Live Catalog Listings ({products.length})
                    </h4>
                    {products.map((p) => (
                      <div key={p.id} className="p-3 rounded-2xl bg-[#11241B] border hairline-soft flex items-center gap-3">
                        <img src={p.image_url} alt={p.title} className="w-12 h-12 rounded-xl object-cover border hairline" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F4EFE3] truncate">{p.title}</p>
                          <p className="text-[11px] text-[#B4C0B7]">
                            {p.category} · {p.price_label}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteProduct(p.id);
                            await onRefreshData();
                            notify('Deleted catalog listing.');
                          }}
                          aria-label={`Delete ${p.title}`}
                          className="p-2 text-[#B4C0B7] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: INSTAGRAM & REELS */}
              {tab === 'instagram' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addInstagramPost({
                          title: igTitle,
                          instagram_url: igUrl,
                          media_url: igMediaUrl,
                          poster_url: igMediaUrl.endsWith('.mp4') ? './media/luxury-modular-kitchen.jpg' : igMediaUrl,
                          media_type: igType,
                          category_tag: igTag,
                          caption: igCaption,
                        });
                        await onRefreshData();
                        setIgTitle('');
                        setIgCaption('');
                        notify('Published Reel/Post to live Instagram feed!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Unable to save Instagram post.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 rounded-2xl bg-[#11241B] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F4EFE3]">
                      Add Instagram Reel or Post ({brand.instagramHandle})
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={igTitle}
                        onChange={(e) => setIgTitle(e.target.value)}
                        placeholder="Reel / Post Headline"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <select
                        value={igType}
                        onChange={(e) => setIgType(e.target.value as 'reel' | 'photo')}
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      >
                        <option value="reel">Reel / Video Walkthrough</option>
                        <option value="photo">Curated Photo Post</option>
                      </select>
                      <input
                        value={igUrl}
                        onChange={(e) => setIgUrl(e.target.value)}
                        placeholder="Instagram Reel/Post Link (auto-generates embed)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={igTag}
                        onChange={(e) => setIgTag(e.target.value)}
                        placeholder="Category tag (e.g., Commercial B2B, Kitchens)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        value={igMediaUrl}
                        onChange={(e) => setIgMediaUrl(e.target.value)}
                        placeholder="Direct MP4/Photo URL or upload video/photo ->"
                        className="flex-1 min-w-[200px] rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                      />
                      <label className="px-4 py-2.5 rounded-full border hairline text-xs text-[#E5C98B] cursor-pointer hover:bg-[#264D38]">
                        Upload Video / Photo
                        <input
                          type="file"
                          accept="image/*,video/mp4,video/webm,video/quicktime"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'reels', igTitle || f.name, (url) => setIgMediaUrl(url));
                          }}
                        />
                      </label>
                    </div>
                    <QuickAssetPicker assets={assets} allowVideo onSelect={(url) => setIgMediaUrl(url)} />
                    <textarea
                      rows={2}
                      value={igCaption}
                      onChange={(e) => setIgCaption(e.target.value)}
                      placeholder="Instagram caption..."
                      className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2.5 text-xs text-[#F4EFE3]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      Publish to Instagram Showcase
                    </button>
                  </form>

                  <div className="space-y-2.5">
                    {instagramPosts.map((ig) => (
                      <div key={ig.id} className="p-3 rounded-2xl bg-[#11241B] border hairline-soft flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-black border hairline overflow-hidden shrink-0">
                          <img src={ig.poster_url || ig.media_url} alt={ig.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F4EFE3] truncate">{ig.title}</p>
                          <p className="text-[11px] text-[#B4C0B7] truncate">
                            {ig.media_type.toUpperCase()} · {ig.instagram_url}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteInstagramPost(ig.id);
                            await onRefreshData();
                            notify('Removed Instagram post.');
                          }}
                          aria-label={`Delete ${ig.title}`}
                          className="p-2 text-[#B4C0B7] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: OWNER PROFILE, DISPATCHES & SECURITY */}
              {tab === 'owner' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.updateBrandProfile(profileForm);
                        await onRefreshData();
                        notify('Updated WoodSide by Priyali (Woodside Habitat) Owner & Brand Profile.');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Failed to save brand profile.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 rounded-2xl bg-[#11241B] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F4EFE3]">Edit Owner &amp; Headquarters Information</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-1">
                          Founder &amp; Owner Name
                        </label>
                        <input
                          value={profileForm.founderName}
                          onChange={(e) => setProfileForm({ ...profileForm, founderName: e.target.value })}
                          className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-1">
                          Opening Hours
                        </label>
                        <input
                          value={profileForm.hours}
                          onChange={(e) => setProfileForm({ ...profileForm, hours: e.target.value })}
                          className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-1">
                        Studio &amp; Plant Address
                      </label>
                      <input
                        value={profileForm.address}
                        onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                        className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] tracking-[0.2em] uppercase text-[#C8A45D] mb-1">
                        Owner Story / B2B Manifesto Note
                      </label>
                      <textarea
                        rows={3}
                        value={profileForm.founderNote}
                        onChange={(e) => setProfileForm({ ...profileForm, founderNote: e.target.value })}
                        className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        value={profileForm.foundersPhotoUrl}
                        onChange={(e) => setProfileForm({ ...profileForm, foundersPhotoUrl: e.target.value })}
                        placeholder="Owner studio photo URL"
                        className="flex-1 min-w-[200px] rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <label className="px-4 py-2 rounded-full border hairline text-xs text-[#E5C98B] cursor-pointer hover:bg-[#264D38]">
                        Upload Owner Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f)
                              handleFileUpload(f, 'founders', `${profileForm.founderName} Portrait`, (url) =>
                                setProfileForm((prev) => ({ ...prev, foundersPhotoUrl: url }))
                              );
                          }}
                        />
                      </label>
                    </div>
                    <QuickAssetPicker
                      assets={assets}
                      onSelect={(url) => setProfileForm((prev) => ({ ...prev, foundersPhotoUrl: url }))}
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      Save Owner &amp; Brand Profile
                    </button>
                  </form>

                  {/* Publish New Owner Dispatch */}
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addOwnerUpdate({
                          author_name: dispatchAuthor,
                          headline: dispatchHeadline,
                          tag: dispatchTag,
                          image_url: dispatchImg,
                          story: dispatchStory,
                        });
                        await onRefreshData();
                        setDispatchHeadline('');
                        setDispatchStory('');
                        notify('Published new Owner Dispatch!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Unable to publish update.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 rounded-2xl bg-[#11241B] border hairline space-y-4"
                  >
                    <h4 className="font-display text-xl text-[#F4EFE3] flex items-center gap-2">
                      <PenSquare className="w-4 h-4 text-[#C8A45D]" /> Publish Founder Dispatch / Announcement
                    </h4>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <input
                        required
                        value={dispatchHeadline}
                        onChange={(e) => setDispatchHeadline(e.target.value)}
                        placeholder="Headline"
                        className="sm:col-span-2 rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={dispatchTag}
                        onChange={(e) => setDispatchTag(e.target.value)}
                        placeholder="Tag (e.g., B2B Handover)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        value={dispatchAuthor}
                        onChange={(e) => setDispatchAuthor(e.target.value)}
                        placeholder="Author"
                        className="w-48 rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={dispatchImg}
                        onChange={(e) => setDispatchImg(e.target.value)}
                        placeholder="Image URL"
                        className="flex-1 min-w-[180px] rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <label className="px-4 py-2 rounded-full border hairline text-xs text-[#E5C98B] cursor-pointer hover:bg-[#264D38]">
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'updates', dispatchHeadline || f.name, (url) => setDispatchImg(url));
                          }}
                        />
                      </label>
                    </div>
                    <QuickAssetPicker assets={assets} onSelect={(url) => setDispatchImg(url)} />
                    <textarea
                      required
                      rows={3}
                      value={dispatchStory}
                      onChange={(e) => setDispatchStory(e.target.value)}
                      placeholder="Write your commercial update or 10,000 sq. ft. factory dispatch..."
                      className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-outline">
                      Publish Dispatch
                    </button>
                  </form>

                  <div className="space-y-2">
                    {ownerUpdates.map((u) => (
                      <div key={u.id} className="p-3 rounded-2xl bg-[#11241B] border hairline-soft flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm text-[#F4EFE3] truncate">{u.headline}</p>
                          <p className="text-[11px] text-[#B4C0B7]">
                            {u.author_name} · {u.tag}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteOwnerUpdate(u.id);
                            await onRefreshData();
                            notify('Deleted dispatch.');
                          }}
                          aria-label={`Delete ${u.headline}`}
                          className="p-2 text-[#B4C0B7] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Change Passcode */}
                  <div className="p-5 rounded-2xl bg-[#11241B] border hairline-soft flex flex-wrap items-center gap-3">
                    <input
                      type="password"
                      value={newPass}
                      onChange={(e) => setNewPass(e.target.value)}
                      placeholder="Update Owner Studio Passcode (min 6 chars)"
                      className="flex-1 min-w-[200px] rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          const res = await api.changePasscode(newPass);
                          setNewPass('');
                          notify(res.message);
                        } catch (err) {
                          notify(err instanceof Error ? err.message : 'Unable to update passcode.');
                        }
                      }}
                      className="px-4 py-2 rounded-full border hairline text-xs text-[#E5C98B] hover:bg-[#264D38]"
                    >
                      Update Passcode
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: PORTFOLIO PROJECTS */}
              {tab === 'projects' && (
                <div className="space-y-8">
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setBusy(true);
                      try {
                        await api.addProject({
                          title: projTitle,
                          segment: projSeg,
                          location: projLoc,
                          area_sqft: projArea,
                          scope: projScope,
                          description: projDesc,
                          image_url: projImg,
                          featured: true,
                        });
                        await onRefreshData();
                        setProjTitle('');
                        setProjDesc('');
                        notify('Added turnkey project to live Portfolio!');
                      } catch (err) {
                        notify(err instanceof Error ? err.message : 'Error saving project.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="p-6 rounded-2xl bg-[#11241B] border hairline space-y-4"
                  >
                    <h3 className="font-display text-2xl text-[#F4EFE3]">Add Completed Commercial / Turnkey Site</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <input
                        required
                        value={projTitle}
                        onChange={(e) => setProjTitle(e.target.value)}
                        placeholder="Project title (e.g., Signature Global Experience Lounge)"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <select
                        value={projSeg}
                        onChange={(e) => setProjSeg(e.target.value)}
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      >
                        <option>Commercial Turnkey</option>
                        <option>Corporate Offices</option>
                        <option>Luxury Salons &amp; Studios</option>
                        <option>Malls &amp; Showrooms</option>
                        <option>Developer Turnkey</option>
                        <option>Residential Turnkey</option>
                      </select>
                      <input
                        value={projLoc}
                        onChange={(e) => setProjLoc(e.target.value)}
                        placeholder="Site location"
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <input
                        value={projArea}
                        onChange={(e) => setProjArea(e.target.value)}
                        placeholder="Area sq. ft."
                        className="rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                    </div>
                    <input
                      value={projScope}
                      onChange={(e) => setProjScope(e.target.value)}
                      placeholder="Scope summary"
                      className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <input
                        required
                        value={projImg}
                        onChange={(e) => setProjImg(e.target.value)}
                        placeholder="Image URL"
                        className="flex-1 min-w-[200px] rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                      />
                      <label className="px-4 py-2 rounded-full border hairline text-xs text-[#E5C98B] cursor-pointer hover:bg-[#264D38]">
                        Upload Site Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleFileUpload(f, 'projects', projTitle || f.name, (url) => setProjImg(url));
                          }}
                        />
                      </label>
                    </div>
                    <QuickAssetPicker assets={assets} onSelect={(url) => setProjImg(url)} />
                    <textarea
                      required
                      rows={2}
                      value={projDesc}
                      onChange={(e) => setProjDesc(e.target.value)}
                      placeholder="Materials deployed, developer client & execution highlight..."
                      className="w-full rounded-xl bg-[#162E22] border hairline px-3.5 py-2 text-xs text-[#F4EFE3]"
                    />
                    <button type="submit" disabled={busy} className="btn btn-gold">
                      Add Portfolio Case Study
                    </button>
                  </form>

                  <div className="space-y-2">
                    {projects.map((pr) => (
                      <div key={pr.id} className="p-3 rounded-2xl bg-[#11241B] border hairline-soft flex items-center gap-3">
                        <img src={pr.image_url} alt={pr.title} className="w-12 h-12 rounded-xl object-cover border hairline" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-[#F4EFE3] truncate">{pr.title}</p>
                          <p className="text-[11px] text-[#B4C0B7]">
                            {pr.segment} · {pr.location} · {pr.area_sqft}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await api.deleteProject(pr.id);
                            await onRefreshData();
                            notify('Deleted project.');
                          }}
                          aria-label={`Delete ${pr.title}`}
                          className="p-2 text-[#B4C0B7] hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: CLIENT LEADS */}
              {tab === 'inquiries' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-2xl text-[#F4EFE3]">
                      Commercial Leads &amp; Consultation Briefs
                    </h3>
                    <button
                      type="button"
                      onClick={() => api.getInquiries().then((r) => setInquiries(r.inquiries))}
                      className="px-4 py-1.5 rounded-full border hairline text-xs text-[#E5C98B] hover:bg-[#264D38]"
                    >
                      Refresh Leads
                    </button>
                  </div>
                  {inquiries.length === 0 ? (
                    <p className="text-xs text-[#B4C0B7]">No inquiries received yet.</p>
                  ) : (
                    inquiries.map((inq) => (
                      <div key={inq.id} className="p-5 rounded-2xl bg-[#11241B] border hairline space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-display text-lg text-[#F4EFE3]">{inq.client_name}</p>
                            <p className="text-xs text-[#C8A45D]">
                              {inq.phone} · {inq.email || 'No email'} · {inq.city}
                            </p>
                          </div>
                          <select
                            value={inq.status}
                            onChange={async (e) => {
                              await api.updateInquiryStatus(inq.id, e.target.value);
                              setInquiries((prev) =>
                                prev.map((x) => (x.id === inq.id ? { ...x, status: e.target.value } : x))
                              );
                            }}
                            className="rounded-full bg-[#162E22] border hairline px-3.5 py-1.5 text-xs text-[#E5C98B]"
                          >
                            <option>New</option>
                            <option>In Discussion</option>
                            <option>Proposal Sent</option>
                            <option>Site Visit Scheduled</option>
                            <option>Closed</option>
                          </select>
                        </div>
                        <p className="text-xs text-[#B4C0B7]">
                          <strong className="text-[#F4EFE3]">{inq.project_type}</strong> · {inq.budget_tier}
                        </p>
                        {inq.message && <p className="text-xs text-[#F4EFE3]/85 leading-relaxed">{inq.message}</p>}
                        {inq.moodboard_items.length > 0 && (
                          <p className="text-[11px] text-[#E5C98B]">
                            Shortlisted: {inq.moodboard_items.map((m) => m.title).join(', ')}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
