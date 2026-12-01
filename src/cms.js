import { committee } from "./About";
import { createClient } from "@supabase/supabase-js";

// ==========================================
// DEFAULT WEBSITE CONTENT
// ==========================================

export const seed = {
  event: {
    date: "18 DEC 2026",
    time: "3 PM onwards",
    entry: "FREE ENTRY",
    nepaliDate: "पुस ३, २०८३",
    countdown: "2026-12-18T15:00:00+05:45",
    venue: "Buddhijivi Chowk, Jaleshwor, Nepal",
    email: "mahottarimusicalfestival@gmail.com",
    phone: "+9779812148801",

    // Official social media links
    facebook: "https://www.facebook.com/profile.php?id=61596253614074",
    instagram: "",
    tiktok: "https://www.tiktok.com/@mahottarimusicalfestival",
    youtube: "",
    whatsapp: "https://wa.me/9779812148801",

    volunteerUrl: "https://forms.gle/T7iJJKWtfDg4btAZ7",
  },

  team: committee,

  artists: [
    ["Kamal Khatri", "kamal.jpg"],
    ["Himesh Chaudhary", "himesh.png"],
    ["Dr. Ablash Labh", ""],
    ["Lalit Kamat", ""],
    ["Akshay Bunker", "", "https://youtu.be/RsGPUC-N62U"],
    ["Mr. Mandal", "", "https://youtu.be/oAhRZtDipSs"],
    ["Janakpurian Youth Band", "", "", "Live band"],
    ["5 cultural dance groups", "", "", "Cultural group"],
    ["DK Sagar", "", "", "Solo artist", "Under discussion"],
    ["Maniya", "", "", "Solo artist", "Under discussion"],
  ].map(
    ([
      name,
      photo,
      youtube = "",
      category = "Solo artist",
      status = "Confirmed",
    ]) => ({
      name,
      photo,
      youtube,
      category,
      status,
      bio: "",
      visible: true,
    }),
  ),

  // Official partners
  partners: [
    ["Citizens Welfare Center (CWC)", "Organized by", "", ""],
    [
      "Solutions Path Technology Pvt. Ltd.",
      "Co-organized by",
      "spt.jpg",
      "https://solutionspathtechnology.com.np/",
    ],
    ["Team Alpha", "Managed by", "", ""],
    ["Jaleshwor Municipality", "Supported by", "", ""],
    [
      "Janakpurdham Gallery",
      "Media partner",
      "jdg.jpg",
      "https://www.facebook.com/Janakpurdhamgallery",
    ],
    [
      "Thug Life Janakpur",
      "Media partner",
      "tlj.jpg",
      "https://www.facebook.com/thuglifejnk18",
    ],
  ].map(([name, role, photo = "", url = ""]) => ({
    name,
    role,
    photo,
    url,
  })),

  experience: [
    {
      title: "Live performances.",
      description: "Contemporary and regional artists on one stage.",
      photo: "",
    },
    {
      title: "Mithila comes alive.",
      description: "Traditional dance, folk music and cultural expression.",
      photo: "",
    },
    {
      title: "Discover Jaleshwor.",
      description: "Free public entry, youth participation and local talent.",
      photo: "",
    },
  ],

  content: {
    story: "",
    mission: "",
    vision: "",
  },
};

// ==========================================
// SUPABASE CONFIGURATION
// ==========================================

const url = import.meta.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, "");

const key = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY
)?.trim();

export const configured = !!(url && key);

const supabase = configured
  ? createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storageKey: "mmf-admin-session",
      },
    })
  : null;

// ==========================================
// CHECK ADMIN AUTHORIZATION
// ==========================================

async function isAdmin(userId) {
  if (!supabase || !userId) return false;

  const { data, error } = await supabase
    .from("admins")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (error) throw error;

  return !!data;
}

// ==========================================
// RESTORE SAVED LOGIN SESSION
// ==========================================

export async function session() {
  if (!supabase) return false;

  try {
    const { data, error } = await supabase.auth.getSession();

    if (error || !data.session) {
      return false;
    }

    const { data: userData, error: userError } = await supabase.auth.getUser();

    if (userError || !userData.user) {
      return false;
    }

    return await isAdmin(userData.user.id);
  } catch (error) {
    console.error("Session verification failed:", error);
    return false;
  }
}

// ==========================================
// ADMINISTRATOR LOGIN
// ==========================================

export async function login(email, password) {
  if (!configured) {
    throw new Error("Configure Supabase first");
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    throw new Error(error.message);
  }

  try {
    const authorized = await isAdmin(data.user?.id);

    if (!authorized) {
      throw new Error("Not an authorized administrator");
    }

    return true;
  } catch (error) {
    await supabase.auth.signOut({
      scope: "local",
    });

    throw error;
  }
}

// ==========================================
// ADMINISTRATOR LOGOUT
// ==========================================

export async function logout() {
  if (!supabase) return;

  const { error } = await supabase.auth.signOut({
    scope: "local",
  });

  if (error) {
    console.error("Sign out warning:", error.message);
  }
}

// ==========================================
// LOAD WEBSITE CONTENT
// ==========================================

export async function load() {
  if (!configured) {
    return structuredClone(seed);
  }

  const { data, error } = await supabase
    .from("site_content")
    .select("content")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    console.error("Content loading failed:", error);
    throw new Error(error.message);
  }

  const content = data?.content;

  if (!content) {
    return structuredClone(seed);
  }

  return {
    ...structuredClone(seed),
    ...content,

    event: {
      ...seed.event,
      ...content.event,
    },

    content: {
      ...seed.content,
      ...content.content,
    },
  };
}

// ==========================================
// PUBLISH WEBSITE CONTENT
// ==========================================

export async function save(data) {
  if (!configured) {
    throw new Error("Supabase is not configured");
  }

  const authorized = await session();

  if (!authorized) {
    throw new Error("Session expired or unauthorized. Please sign in again.");
  }

  const { error } = await supabase.from("site_content").upsert(
    {
      id: 1,
      content: data,
    },
    {
      onConflict: "id",
    },
  );

  if (error) {
    console.error("Publishing failed:", error);
    throw new Error(error.message);
  }

  return true;
}

// ==========================================
// SUPABASE MEDIA UPLOAD
// ==========================================

export async function uploadMedia(file, folder = "general") {
  if (!(await session())) {
    throw new Error("Administrator login required");
  }

  if (!file) {
    throw new Error("Please select an image");
  }

  const types = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  const extension = types[file.type];

  if (!extension) {
    throw new Error("Only JPG, PNG and WebP are allowed");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Maximum image size is 5 MB");
  }

  const allowedFolders = [
    "artists",
    "team",
    "partners",
    "experience",
    "general",
  ];

  const safeFolder = allowedFolders.includes(folder) ? folder : "general";

  const filePath = `${safeFolder}/${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from("mmf-media")
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false,
    });

  if (error) throw error;

  const { data } = supabase.storage.from("mmf-media").getPublicUrl(filePath);

  return data.publicUrl;
}
