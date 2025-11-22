const apiUrl = process.env.NEXT_PUBLIC_BASE_API_URL

if (!apiUrl) {
  throw new Error('Environment variable NEXT_PUBLIC_BASE_API_URL is not defined')
}

const createApiUrl = (endpoint: string) => `${apiUrl}/api/${endpoint}`

export const API = {
  BaseURL: `${apiUrl}/resources/`,
  Auth: {
    login: createApiUrl('app/signin'),
    register: createApiUrl('app/signup'),
    changeRole: createApiUrl('user/change-role'),
  },
  App: {
    provinces: createApiUrl('app/provinces'),
    counties: createApiUrl('app/counties'),
    managedCities: createApiUrl('app/managed-cities'),
    languages: createApiUrl('app/languages'),
    statistics: createApiUrl('app/statistic-info'),
    fullUserInfo: createApiUrl('app/full-info'),
    topAttractions: createApiUrl('app/top-attractions'),
    Attraction: {
      getAttractions: createApiUrl('app/attractions'),
      attractionTypeList: createApiUrl('app/attraction-type-list'),
      getAttractionComments: createApiUrl('app/attraction-comments'),
      getAttractionInfo: createApiUrl('app/attraction-info'),
      topLeadersByCity: createApiUrl('app/top-leaders-by-city'),
    },
    Leader: {
      getLeaders: createApiUrl('app/leaders'),
      getTopLeaders: createApiUrl('app/top-leaders'),
    },
    Post: {
      getAllPosts: createApiUrl('app/post/all-posts'),
      getAllPostComments: createApiUrl('app/post-comments'),
      topTags: createApiUrl('app/post/top-tags'),
      getPostById: createApiUrl('app/post/post-info'),
      latestPosts: createApiUrl('app/post/latest-posts'),
    },
    Upload: {
      userProfile: createApiUrl('app/upload-user-profile'),
    },
  },
  User: {
    userInfo: createApiUrl('user/userInfo'),
    editUser: createApiUrl('user/edit-user'),
    editLeaderInfo: createApiUrl('user/edit-leader'),
    fullUserInfo: createApiUrl('user/full-info'),
    getMyTickets: createApiUrl('user/my-tickets'),
    getMyPosts: createApiUrl('user/my-posts'),
    getMyChangeRoleReq: createApiUrl('user/get-my-change-role-request'),
    getMyFollowers: createApiUrl('user/my-followers'),
    getMyFollowings: createApiUrl('user/my-followings'),
    getMySaves: createApiUrl('user/my-saves'),
    getMyFavorites: createApiUrl('user/my-favorites'),
    getMyVisiteds: createApiUrl('user/my-visiteds'),
    getAttractionByType: createApiUrl('user/attraction-by-type'),
    getMyWishVisits: createApiUrl('user/my-wish-visits'),
    leaderFeatureInfoUser: createApiUrl('user/leaderInfo'),
    userPosts: createApiUrl('app/user-posts'),
    followUser: createApiUrl('user/follow-user'),
    unfollowUser: createApiUrl('user/unfollow-user'),
    Attraction: {
      getAttractionInfo: createApiUrl('user/attraction-detail'),
      userAttractionTransaction: createApiUrl('user/make-user-attraction'),
      rateAttraction: createApiUrl('user/rate-attraction'),
    },
    Ticket: {
      getTickets: createApiUrl('user/tickets'),
      getTicket: createApiUrl('user/ticket'),
      create: createApiUrl('user/create-ticket'),
      deleteTicket: createApiUrl('user/delete-ticket'),
      editTicket: createApiUrl('user/edit-ticket'),
      getMessages: createApiUrl('user/ticket-messages'),
      sendMessage: createApiUrl('user/send-ticket-message'),
      getMyTickets: createApiUrl('user/my-tickets'),
      getMyTicket: createApiUrl('user/my-ticket'),
      getMyTicketMessages: createApiUrl('user/my-ticket-messages'),
    },
    Post: {
      uploadPostContent: createApiUrl('user/post/upload-post-content'),
      uploadPostCover: createApiUrl('user/post/upload-post-cover'),
      removePostCover: createApiUrl('user/upload-post-content'),
      addEditPost: createApiUrl('user/post/add-edit'),
      likePost: createApiUrl('user/post/like-post'),
      unlikePost: createApiUrl('user/post/unlike-post'),
      savePost: createApiUrl('user/post/save-post'),
      unsavePost: createApiUrl('user/post/unsave-post'),
      registerComment: createApiUrl('user/comment'),
      getPostById: createApiUrl('user/post/post-info'),
    },
  },
}