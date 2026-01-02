import { StyleSheet } from 'react-native';
import { COLORS, SIZES, SPACING } from '../utils/constants';

export const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.medium,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 8,
    padding: SPACING.medium,
    marginBottom: SPACING.medium,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: SIZES.xlarge,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.small,
  },
  body: {
    fontSize: SIZES.medium,
    color: COLORS.textLight,
    lineHeight: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.large,
  },
  errorText: {
    color: COLORS.error,
    fontSize: SIZES.large,
    textAlign: 'center',
    marginTop: SPACING.medium,
  },
  profileContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  profileContent: {
    padding: SPACING.large,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.medium,
  },
  detailLabel: {
    fontSize: SIZES.medium,
    fontWeight: '600',
    color: COLORS.textLight,
    width: 80,
  },
  detailValue: {
    fontSize: SIZES.medium,
    color: COLORS.text,
    flex: 1,
  },
});