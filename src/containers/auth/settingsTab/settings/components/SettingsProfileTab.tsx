import { MoveRight, Trash } from "lucide-react-native";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import {
  CameraIcon,
  EmailIcon,
  LockIcon,
  MobileNumberIcon,
  PersonIcon,
} from "@/assets/svg";
import {
  InputField,
  LabelText,
  MediumText,
  PrimaryButton,
  UserAvatar,
} from "@/components/common";
import {
  DeleteAccountModal,
  UploadProfileImageModal,
} from "@/components/modals";
import { useSettingsProfile } from "@/containers/auth/settingsTab/settings/hooks";
import { radius, sizes, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

/** Profile avatar size from settings design spec. */
const AVATAR_SIZE = scaleSize(90);
const AVATAR_RING_PADDING = scaleSize(3);

/**
 * Profile tab — view/edit mode with image picker and delete account.
 */
const SettingsProfileTab = () => {
  const { colors } = useTheme();

  const {
    t,
    validationMessage,
    isEditing,
    isSubmitting,
    imageSheetVisible,
    firstName,
    lastName,
    mobile,
    email,
    imageUri,
    errors,
    walletBalance,
    deleteError,
    clearDeleteError,
    isDeleteModalVisible,
    isDeleting,
    handleChange,
    handleEditPress,
    handleCancelPress,
    handleAvatarPress,
    handleCloseImageSheet,
    handleGalleryPress,
    handleCameraPress,
    handleSaveChanges,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleConfirmDelete,
  } = useSettingsProfile();

  return (
    <View style={styles.card}>
      <View style={styles.avatarSection}>
        <TouchableOpacity
          accessibilityLabel={t("settingsEditAvatar")}
          accessibilityRole="button"
          activeOpacity={0.7}
          disabled={!isEditing || isSubmitting}
          onPress={handleAvatarPress}
          style={styles.avatarWrap}
        >
          <View
            style={[
              styles.avatarRing,
              {
                borderColor: colors.cardBorder,
                height: AVATAR_SIZE + AVATAR_RING_PADDING * 2,
                width: AVATAR_SIZE + AVATAR_RING_PADDING * 2,
              },
            ]}
          >
            <UserAvatar imageUri={imageUri} size={AVATAR_SIZE} />
          </View>
          {isEditing ? (
            <View
              pointerEvents="none"
              style={[styles.editBadge, { backgroundColor: colors.primary }]}
            >
              <CameraIcon
                color={colors.white}
                height={scaleSize(18)}
                width={scaleSize(18)}
              />
            </View>
          ) : null}
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.7}
          disabled={isSubmitting}
          hitSlop={8}
          onPress={isEditing ? handleCancelPress : handleEditPress}
          style={styles.editLink}
        >
          <LabelText
            color={colors.settingsEdit}
            text={
              isEditing ? t("settingsDiscardProfile") : t("settingsEditProfile")
            }
          />
        </TouchableOpacity>
      </View>

      <MediumText
        color={colors.white}
        style={styles.sectionTitle}
        text={t("settingsPersonalInformation")}
        textAlign="center"
      />

      <View style={[styles.form, !isEditing && styles.formWithoutSubmit]}>
        <InputField
          autoCapitalize="words"
          editable={isEditing && !isSubmitting}
          error={validationMessage(errors.firstName)}
          inputContainerStyle={styles.lockedWhiteInput}
          label={t("firstName")}
          labelStyle={styles.fieldLabel}
          leftIcon={
            <PersonIcon height={sizes.inputIcon} width={sizes.inputIcon} />
          }
          onChangeText={(text) => handleChange("firstName", text)}
          placeholder={t("firstNamePlaceholder")}
          placeholderTextColor={colors.settingsPlaceholder}
          value={firstName}
        />
        <InputField
          autoCapitalize="words"
          editable={isEditing && !isSubmitting}
          error={validationMessage(errors.lastName)}
          inputContainerStyle={styles.lockedWhiteInput}
          label={t("lastName")}
          labelStyle={styles.fieldLabel}
          leftIcon={
            <PersonIcon height={sizes.inputIcon} width={sizes.inputIcon} />
          }
          onChangeText={(text) => handleChange("lastName", text)}
          placeholder={t("lastNamePlaceholder")}
          placeholderTextColor={colors.settingsPlaceholder}
          value={lastName}
        />
        <InputField
          autoCapitalize="none"
          autoComplete="email"
          editable={false}
          inputContainerStyle={styles.lockedWhiteInput}
          inputStyle={{ color: colors.inputText }}
          keyboardType="email-address"
          label={t("emailAddress")}
          labelStyle={styles.fieldLabel}
          leftIcon={
            <EmailIcon height={sizes.inputIcon} width={sizes.inputIcon} />
          }
          placeholder={t("emailPlaceholder")}
          placeholderTextColor={colors.settingsPlaceholder}
          rightIcon={
            <LockIcon height={sizes.inputIcon} width={sizes.inputIcon} />
          }
          value={email}
        />
        <InputField
          editable={isEditing && !isSubmitting}
          error={validationMessage(errors.mobile)}
          inputContainerStyle={styles.lockedWhiteInput}
          keyboardType="phone-pad"
          label={t("mobileNumber")}
          labelStyle={styles.fieldLabel}
          leftIcon={
            <MobileNumberIcon
              height={sizes.inputIcon}
              width={sizes.inputIcon}
            />
          }
          onChangeText={(text) => handleChange("mobile", text)}
          placeholder={t("mobilePlaceholder")}
          placeholderTextColor={colors.settingsPlaceholder}
          value={mobile}
        />
      </View>

      {isEditing ? (
        <View style={styles.actions}>
          <PrimaryButton
            buttonStyle={styles.submitButton}
            disabled={isSubmitting}
            loading={isSubmitting}
            onPress={() => {
              void handleSaveChanges();
            }}
            rightIcon={<MoveRight color={colors.white} />}
            title={t("settingsSaveChanges")}
          />
        </View>
      ) : null}

      <View
        style={[
          styles.deleteSection,
          isEditing && styles.deleteSectionEditing,
        ]}
      >
        <PrimaryButton
          buttonStyle={[
            styles.deleteButton,
            {
              backgroundColor: colors.primary,
              borderColor: colors.primary,
            },
          ]}
          disabled={isSubmitting || isDeleting}
          leftIcon={
            <Trash
              color={colors.white}
              height={scaleSize(18)}
              width={scaleSize(18)}
            />
          }
          onPress={handleOpenDeleteModal}
          title={t("settingsDeleteAccount")}
        />
      </View>

      <DeleteAccountModal
        error={deleteError}
        loading={isDeleting}
        onCancel={handleCloseDeleteModal}
        onClearError={clearDeleteError}
        onConfirm={(password) => {
          void handleConfirmDelete(password);
        }}
        visible={isDeleteModalVisible}
        walletBalance={walletBalance}
      />

      <UploadProfileImageModal
        cameraLabel={t("settingsCamera")}
        cancelLabel={t("cancel")}
        galleryLabel={t("settingsGallery")}
        onCamera={handleCameraPress}
        onCancel={handleCloseImageSheet}
        onGallery={handleGalleryPress}
        title={t("addYourProfileHeading")}
        description={t("addYourProfileDescription")}
        visible={imageSheetVisible}
      />
    </View>
  );
};

export default SettingsProfileTab;

const styles = StyleSheet.create({
  actions: {
    alignItems: "center",
    gap: spacing.md,
  },
  avatarRing: {
    alignItems: "center",
    borderRadius: (AVATAR_SIZE + AVATAR_RING_PADDING * 2) / 2,
    borderWidth: scaleSize(2),
    justifyContent: "center",
    padding: AVATAR_RING_PADDING,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  avatarWrap: {
    height: AVATAR_SIZE + AVATAR_RING_PADDING * 2,
    width: AVATAR_SIZE + AVATAR_RING_PADDING * 2,
  },
  card: {
    borderRadius: radius.xl,
    paddingHorizontal: scaleSize(2),
    paddingVertical: spacing.xl,
  },
  deleteButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
  },
  deleteSection: {
    marginTop: spacing.xl,
    width: "100%",
  },
  deleteSectionEditing: {
    marginTop: spacing.md,
  },
  editBadge: {
    alignItems: "center",
    borderRadius: radius.full,
    bottom: 0,
    height: scaleSize(34),
    justifyContent: "center",
    position: "absolute",
    right: 0,
    width: scaleSize(34),
  },
  editLink: {
    position: "absolute",
    right: 0,
    top: 0,
  },
  fieldLabel: {
    lineHeight: scaleSize(20),
  },
  form: {
    gap: scaleSize(14),
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
    width: "100%",
  },
  formWithoutSubmit: {
    marginBottom: 0,
  },
  lockedWhiteInput: {
    opacity: 1,
  },
  sectionTitle: {
    fontSize: scaleSize(20),
    letterSpacing: 0.2,
    lineHeight: scaleSize(24),
  },
  submitButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
  },
});
